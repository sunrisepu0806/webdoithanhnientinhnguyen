import 'server-only';
import { randomBytes } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// Máy chủ web chính gọi API thành viên của trang quản trị.
// Trên máy: trang quản trị ở cổng 3001 dùng Firebase giả lập, khóa tạm tự sinh.
// Web thật (NEXT_PUBLIC_MEMBER_AREA=on): gọi qua HTTPS bằng khóa riêng MEMBER_SERVICE_KEY, giống nhau ở hai máy chủ.
const PHAT_TRIEN = process.env.NODE_ENV === 'development';
const WEB_THAT = !PHAT_TRIEN && process.env.NEXT_PUBLIC_MEMBER_AREA === 'on';
const QUAN_TRI = PHAT_TRIEN ? 'http://localhost:3001' : (process.env.ADMIN_API_URL || 'https://dtntnqnu.vercel.app').replace(/\/+$/, '');
const TEN_MIEN = new Set(['dtntnqnu.io.vn', 'www.dtntnqnu.io.vn']);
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

/** Khi phát triển: chỉ trên chính máy này. Web thật: chỉ tên miền của Đội. Không nhận yêu cầu từ trang web khác. */
export function duocThu(request: Request) {
  const host = request.headers.get('host') ?? '';
  const origin = request.headers.get('origin');
  if (WEB_THAT) return TEN_MIEN.has(host) && (!origin || origin === `https://${host}`);
  return PHAT_TRIEN && /^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/.test(host) &&
    (!origin || origin === `${new URL(request.url).protocol}//${host}`);
}

export const traLoi = (duLieu: unknown, status = 200) => Response.json(duLieu, { status, headers: { 'Cache-Control': 'no-store' } });

/** Trả về null nếu cổng 3001 không chắc chắn đang dùng Firebase giả lập; khi đó không gửi gì đi. */
export async function goiQuanTri(viec: string, duLieu: unknown, phien?: string) {
  const khoaThat = process.env.MEMBER_SERVICE_KEY ?? '';
  if (!PHAT_TRIEN && (!WEB_THAT || khoaThat.length < 32)) return null;
  const chan = { cache: 'no-store', redirect: 'error' } as const;
  try {
    if (PHAT_TRIEN) {
      const moiTruong = await fetch(`${QUAN_TRI}/api/test-environment`, { ...chan, signal: AbortSignal.timeout(15000) });
      if (!moiTruong.ok || (await moiTruong.json())?.localTest !== true) return null;
    }
    const res = await fetch(`${QUAN_TRI}/api/member/${viec}`, {
      ...chan, method: 'POST', signal: AbortSignal.timeout(20000), body: JSON.stringify(duLieu),
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${PHAT_TRIEN ? khoa() : khoaThat}`, ...(phien && { 'X-Member-Session': phien }) },
    });
    return { status: res.status, cho: Number(res.headers.get('retry-after')) || 0, duLieu: await res.json() as Record<string, unknown> };
  } catch {
    return null;
  }
}
