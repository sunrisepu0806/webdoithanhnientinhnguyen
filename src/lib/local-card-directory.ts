import 'server-only';
import { createHash } from 'node:crypto';
import { readFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { CardMember } from './member-card';

type Directory = { accessKey: string; sampleId: string; trialId?: string; members: Record<string, CardMember> };
let cached: { mtime: number; directory: Directory } | undefined;

export function localCardDirectory() {
  if (process.env.NODE_ENV !== 'development') return null;
  const scope = createHash('sha256').update(process.cwd().toLowerCase()).digest('hex').slice(0, 16);
  const file = join(tmpdir(), 'qnu-card-directory-' + scope + '.json');
  const stat = statSync(file, { throwIfNoEntry: false });
  if (!stat) return null;
  if (!cached || cached.mtime !== stat.mtimeMs) {
    cached = { mtime: stat.mtimeMs, directory: JSON.parse(readFileSync(file, 'utf8')) };
  }
  return cached.directory;
}
