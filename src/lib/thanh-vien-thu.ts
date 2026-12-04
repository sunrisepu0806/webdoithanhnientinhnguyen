import 'server-only';
import { randomBytes } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// BẢN THỬ TRÊN MÁY: máy chủ web chính gọi API của trang quản trị đang dùng Firebase giả lập.
// Khi dùng thật phải có HTTPS, khóa riêng trong biến môi trường của hai máy chủ và cookie Secure.
const QUAN_TRI = 'http://localhost:3001';
const chung = globalThis as typeof globalThis & { __khoaThanhVien?: string };

/** Khóa tạm giữa hai máy chủ, đổi mỗi lần bật lại web chính và không bao giờ gửi xuống trình duyệt. */
function khoa() {
  if (!chung.__khoaThanhVien) {
    const moi = randomBytes(32).toString('hex');
    writeFileSync(join(tmpdir(), 'qnu-member-service-demo.key'), moi, { mode: 0o600 });
    chung.__khoaThanhVien = moi;
  }
  return chung.__khoaThanhVien;
}

/** Chỉ chạy khi phát triển, trên chính máy này và không nhận yêu cầu từ trang web khác. */
export function duocThu(request: Request) {
  const host = request.headers.get('host') ?? '';
  const origin = request.headers.get('origin');
  return process.env.NODE_ENV === 'development' && /^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/.test(host) &&
    (!origin || origin === `${new URL(request.url).protocol}//${host}`);
}

export const traLoi = (duLieu: unknown, status = 200) => Response.json(duLieu, { status, headers: { 'Cache-Control': 'no-store' } });

/** Trả về null nếu cổng 3001 không chắc chắn đang dùng Firebase giả lập; khi đó không gửi gì đi. */
export async function goiQuanTri(viec: string, duLieu: unknown, phien?: string) {
  if (process.env.NODE_ENV !== 'development') return null;
  const chan = { cache: 'no-store', redirect: 'error' } as const;
  try {
    const moiTruong = await fetch(`${QUAN_TRI}/api/test-environment`, { ...chan, signal: AbortSignal.timeout(15000) });
    if (!moiTruong.ok || (await moiTruong.json())?.localTest !== true) return null;
    const res = await fetch(`${QUAN_TRI}/api/member/${viec}`, {
      ...chan, method: 'POST', signal: AbortSignal.timeout(20000), body: JSON.stringify(duLieu),
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${khoa()}`, ...(phien && { 'X-Member-Session': phien }) },
    });
    return { status: res.status, cho: Number(res.headers.get('retry-after')) || 0, duLieu: await res.json() as Record<string, unknown> };
  } catch {
    return null;
  }
}
