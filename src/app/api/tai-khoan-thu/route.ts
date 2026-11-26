import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { existsSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { localCardDirectory } from '@/lib/local-card-directory';

function receiptSignature(digest: string, expires: string) {
  return createHmac('sha256', Buffer.from(digest, 'hex')).update('QNU-THU01:confirm-receipt:' + expires).digest('hex');
}

function readReceipts(file: string) {
  return { shirt: existsSync(file + '.received-shirt'), card: existsSync(file + '.received-card') };
}

export async function POST(request: Request) {
  const url = new URL(request.url);
  if (process.env.NODE_ENV !== 'development' || !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
    return new Response(null, { status: 404 });
  }
  const origin = request.headers.get('origin');
  const host = request.headers.get('host') ?? '';
  if (!/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(host) || (origin && origin !== url.protocol + '//' + host)) {
    return new Response(null, { status: 403 });
  }
  const body = await request.json().catch(() => null);
  if (body?.studentId !== 'QNU-THU01') return new Response(null, { status: 401 });
  const workspace = createHash('sha256').update(process.cwd().toLowerCase()).digest('hex').slice(0, 16);
  const file = join(tmpdir(), 'qnu-local-trial-' + workspace + '.json');
  if (!existsSync(file)) return new Response(null, { status: 404 });
  const account = JSON.parse(readFileSync(file, 'utf8'));
  if (body.studentId !== account.studentId) return new Response(null, { status: 401 });
  const options = { headers: { 'Cache-Control': 'no-store' } };
  if (body.action === 'confirm-receipt') {
    if (body.item !== 'shirt' && body.item !== 'card') return new Response(null, { status: 400 });
    const proof = typeof body.token === 'string' && /^(\d{13})\.([a-f0-9]{64})$/.exec(body.token);
    if (!proof || account.first || Number(proof[1]) <= Date.now() ||
      !timingSafeEqual(Buffer.from(proof[2], 'hex'), Buffer.from(receiptSignature(account.digest, proof[1]), 'hex'))) {
      return new Response(null, { status: 401 });
    }
    try {
      writeFileSync(file + '.received-' + body.item, '', { flag: 'wx', mode: 0o600 });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
    }
    return Response.json(readReceipts(file), options);
  }
  if (body.oneTimeToken !== undefined) {
    if (account.first || body.newPassword !== undefined || typeof body.oneTimeToken !== 'string' || !/^[a-f0-9]{64}$/.test(body.oneTimeToken)) {
      return new Response(null, { status: 401 });
    }
    const hash = createHash('sha256').update(body.oneTimeToken).digest('hex');
    const ticketPath = file + '.signin-' + hash;
    try {
      const ticket = JSON.parse(readFileSync(ticketPath, 'utf8'));
      unlinkSync(ticketPath);
      if (!Number.isSafeInteger(ticket.expires) || ticket.expires <= Date.now() || ticket.digest !== account.digest) {
        return new Response(null, { status: 401 });
      }
    } catch {
      return new Response(null, { status: 401 });
    }
  } else if (typeof body.password !== 'string' || body.password.length > 256 || !timingSafeEqual(scryptSync(body.password, account.salt, 32), Buffer.from(account.digest, 'hex'))) {
    return new Response(null, { status: 401 });
  }
  if (account.first) {
    if (body.newPassword === undefined) return Response.json({ first: true }, options);
    const next = body.newPassword;
    if (typeof next !== 'string' || next.trim().length < 8 || next.length > 256 || next === body.password || next.trim().toUpperCase() === account.studentId) {
      return new Response(null, { status: 400 });
    }
    account.first = false;
    account.salt = randomBytes(16).toString('hex');
    account.digest = scryptSync(next, account.salt, 32).toString('hex');
    writeFileSync(file + '.new', JSON.stringify(account), { mode: 0o600 });
    renameSync(file + '.new', file);
  } else if (body.newPassword !== undefined) {
    return new Response(null, { status: 409 });
  }
  const directory = localCardDirectory();
  const card = directory?.trialId ? directory.members[directory.trialId] : undefined;
  const expires = String(Date.now() + 8 * 60 * 60 * 1000);
  return Response.json({ profile: account.profile, avatar: account.avatar, card, receipts: readReceipts(file),
    receiptToken: expires + '.' + receiptSignature(account.digest, expires) }, options);
}
