import 'server-only';
import { nhatKy as coSan, type BaiNhatKy } from '@/app/_so-tay/nhat-ky';

// Bài Nhật ký do Đội thêm ở trang quản trị (mục Quản trị web phụ).
// Khi chạy thử trên máy thì đọc từ trang quản trị thử ở cổng 3001.
const NGUON = process.env.NODE_ENV === 'development' ? 'http://localhost:3001' : 'https://dtntnqnu.vercel.app';
const LINK = /^https:\/\/(www\.facebook\.com|fb\.watch)\/[^\s"'<>]{1,500}$/;
const NGAY = /^\d{2}\.\d{2}\.\d{4}$/;

function hopLe(b: unknown): b is BaiNhatKy {
  const x = b as Record<string, unknown>;
  return !!x && typeof x.tieuDe === 'string' && x.tieuDe.length > 0 && x.tieuDe.length <= 150
    && typeof x.chuongTrinh === 'string' && x.chuongTrinh.length > 0 && x.chuongTrinh.length <= 40
    && typeof x.ngay === 'string' && NGAY.test(x.ngay) && typeof x.link === 'string' && LINK.test(x.link) && typeof x.video === 'boolean';
}

/** Danh sách mới từ trang quản trị; chưa có bài nào hoặc không tải được thì dùng 52 bài có sẵn. */
export async function taiNhatKy(): Promise<BaiNhatKy[]> {
  try {
    const res = await fetch(NGUON + '/api/public/nhat-ky', { next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) });
    if (res.ok) {
      const ds: unknown = (await res.json())?.bai;
      if (Array.isArray(ds) && ds.length) {
        return ds.slice(0, 500).filter(hopLe).map(b => ({ ngay: b.ngay, chuongTrinh: b.chuongTrinh, tieuDe: b.tieuDe, link: b.link, video: b.video }));
      }
    }
  } catch { /* dùng danh sách có sẵn */ }
  return coSan;
}
