// Run locally with NODE_PATH pointing at the installed Firebase CLI's npm root.
// node scripts/prepare-card-preview.mjs <portrait-and-role.zip>
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import JSZip from 'jszip';
import sharp from 'sharp';
const loadCli = createRequire(import.meta.url);
const { getProjectDefaultAccount } = loadCli('firebase-tools/lib/auth');
const { requireAuth } = loadCli('firebase-tools/lib/requireAuth');
const { Client } = loadCli('firebase-tools/lib/apiv2');

const text = (...values) => String(values.find(v => v != null && String(v).trim()) ?? '').normalize('NFC').trim();
const nameKey = value => text(value).replace(/\s+/g, ' ').toLocaleLowerCase('vi');
const hash = value => crypto.createHash('sha256').update(value).digest('hex');

async function readOptional(file) {
  try { return JSON.parse(await fs.readFile(file, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return null; throw error; }
}

async function main() {
  const zip = await JSZip.loadAsync(await fs.readFile(process.argv[2]));
  const list = JSON.parse((await zip.file('chuc-vu-va-anh.json').async('string')).replace(/^\uFEFF/, ''));
  const imported = new Map();
  for (const row of list) {
    const id = text(row.msv);
    if (!/^\d{10}$/.test(id)) continue;
    if (imported.has(id)) throw Error('MSSV trong ZIP bị trùng.');
    imported.set(id, row);
  }

  const project = 'web-f8d00';
  await requireAuth({ ...getProjectDefaultAccount(process.cwd()), project });
  const client = new Client({ auth: true, apiVersion: 'v1', urlPrefix: 'https://firestore.googleapis.com' });
  const fields = 'mssv msv studentId fullName hoTen name majorAndClass major nganhHoc nganh className class lop group to_id to chucVu position chuc_vu avatarUrl avatar linkDriveAnh linkAnh archived'.split(' ');
  const { body } = await client.post(`projects/${project}/databases/(default)/documents:runQuery`, {
    structuredQuery: { from: [{ collectionId: 'users' }], select: { fields: fields.map(fieldPath => ({ fieldPath })) } },
  });

  const workspace = hash(process.cwd().toLowerCase()).slice(0, 16);
  const output = path.join(os.tmpdir(), 'qnu-card-directory-' + workspace + '.json');
  const previous = await readOptional(output);
  const trial = await readOptional(path.join(os.tmpdir(), 'qnu-local-trial-' + workspace + '.json'));
  const members = {};
  const ambiguous = new Set();
  const trialMatches = [];
  let joined = 0, conflicts = 0, portraits = 0;
  for (const { document } of body) {
    if (!document) continue;
    const d = Object.fromEntries(Object.entries(document.fields || {}).map(([k,v]) => [k, Object.values(v)[0]]));
    if (d.archived === true) continue;
    const id = text(d.studentId, d.mssv, d.msv, document.name.split('/').pop());
    if (!/^\d{10}$/.test(id)) continue;
    if (members[id] || ambiguous.has(id)) { delete members[id]; ambiguous.add(id); continue; }
    const row = imported.get(id);
    const name = text(d.fullName, d.name, d.hoTen);
    const matched = row && name && nameKey(row.ho_ten) === nameKey(name);
    let notice = '';
    if (row && !matched) {
      conflicts++;
      notice = 'Họ tên giữa hai nguồn khác nhau. Ảnh và chức vụ trong ZIP đang chờ đối chiếu.';
    }
    if (matched) joined++;
    let portrait = text(d.avatarUrl, d.avatar, d.linkDriveAnh, d.linkAnh);
    if (trial?.avatar && trial.avatar === portrait && matched) trialMatches.push(id);
    if (!/^(data:image\/(?:webp|jpeg|png);base64,|https:\/\/)/i.test(portrait)) portrait = '';
    const drive = /^https:\/\/drive\.google\.com\/(?:file\/d\/|(?:open|uc)\?(?:[^#]*&)?id=)([\w-]+)/.exec(portrait);
    if (drive) portrait = 'https://lh3.googleusercontent.com/d/' + drive[1];
    if (matched && row.anh) {
      const src = zip.file(row.anh);
      if (!src || path.posix.parse(row.anh).name !== id) throw Error('Ảnh trong ZIP không khớp MSSV.');
      const resized = await sharp(await src.async('nodebuffer')).rotate().resize({ width: 640, height: 640, fit: 'inside', withoutEnlargement: true }).webp({ quality: 85 }).toBuffer();
      portrait = 'data:image/webp;base64,' + resized.toString('base64');
      portraits++;
    }
    const major = text(d.majorAndClass, d.major, d.nganhHoc, d.nganh);
    const className = text(d.className, d.class, d.lop);
    members[id] = {
      id, name: text(name, matched && row.ho_ten || '', 'Chưa cập nhật').toLocaleUpperCase('vi'),
      major: major || className,
      className: major && className && !nameKey(major).endsWith(nameKey(className)) ? className : undefined,
      role: text(matched ? row.chuc_vu : '', d.chucVu, d.chuc_vu, d.position),
      team: text(d.group, d.to, d.to_id, matched ? row.to : '').replace(/^(?:tổ\s*|to_)(\d+)$/i, '$1'),
      portrait, notice,
    };
  }
  const trialId = trialMatches.length === 1 && members[trialMatches[0]] ? trialMatches[0] : undefined;
  const sampleId = trialId || Object.values(members).find(m => m.portrait && m.role && !m.notice)?.id;
  if (!sampleId) throw Error('Không có hồ sơ hoàn chỉnh để xem trước.');
  const accessKey = previous?.accessKey || crypto.randomBytes(12).toString('base64url');
  const temp = output + '.' + crypto.randomUUID();
  await fs.writeFile(temp, JSON.stringify({ members, accessKey, trialId, sampleId }), { mode: 0o600 });
  await fs.rename(temp, output);
  console.log(JSON.stringify({ cards: Object.keys(members).length, joined, conflicts, portraits, ambiguous: ambiguous.size, trialLinked: !!trialId, accessKey }));
}

main().catch(error => { console.error(error.code || error.message); process.exitCode = 1; });
