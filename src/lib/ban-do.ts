import 'server-only';
import { diemDen as coSan, type DiemDen } from '@/app/_so-tay/diem-den';

// Điểm đến mới (từ số 12) do Đội thêm ở trang quản trị (mục Quản trị web phụ · Bản đồ).
// Khi chạy thử trên máy thì đọc từ trang quản trị thử ở cổng 3001.
const NGUON = process.env.NODE_ENV === 'development' ? 'http://localhost:3001' : 'https://dtntnqnu.vercel.app';
const ANH = /^\/api\/public\/anh\/[a-f0-9]{24}$/;
const FB = /^https:\/\/(www\.facebook\.com|fb\.watch)\/[^\s"'<>]{1,500}$/;
const chuoi = (v: unknown, max: number) => typeof v === 'string' && v.length > 0 && v.length <= max;

function hopLe(d: unknown): d is DiemDen {
  const x = d as Record<string, unknown>;
  return !!x && Number.isInteger(x.so) && (x.so as number) >= 12 && (x.so as number) < 1000
    && typeof x.lat === 'number' && typeof x.lon === 'number' && Number.isFinite(x.lat) && Number.isFinite(x.lon)
    && typeof x.trongQuyNhon === 'boolean' && chuoi(x.ten, 80) && chuoi(x.ngay, 40) && chuoi(x.noi, 120) && chuoi(x.moTa, 600)
    && Array.isArray(x.the) && x.the.length <= 3 && x.the.every(t => chuoi(t, 24))
    && (x.anh === undefined || (typeof x.anh === 'string' && ANH.test(x.anh)))
    && (x.chuThichAnh === undefined || chuoi(x.chuThichAnh, 150))
    && Array.isArray(x.anhThem) && x.anhThem.length <= 4 && x.anhThem.every(a => typeof a === 'string' && ANH.test(a))
    && (x.baiViet === undefined || (typeof x.baiViet === 'string' && FB.test(x.baiViet)));
}

/** 11 điểm có sẵn cộng điểm mới từ trang quản trị. Không tải được thì chỉ hiện 11 điểm có sẵn. */
export async function taiDiemDen(): Promise<DiemDen[]> {
  try {
    const res = await fetch(NGUON + '/api/public/ban-do', { next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) });
    if (res.ok) {
      const ds: unknown = (await res.json())?.diem;
      if (Array.isArray(ds)) {
        const moi = ds.slice(0, 100).filter(hopLe).filter(d => !coSan.some(c => c.so === d.so)).map(d => ({
          so: d.so, lat: d.lat, lon: d.lon, trongQuyNhon: d.trongQuyNhon, ganDung: d.ganDung === true,
          ten: d.ten, ngay: d.ngay, noi: d.noi, moTa: d.moTa, the: d.the, baiViet: d.baiViet, chuThichAnh: d.chuThichAnh,
          anh: d.anh && NGUON + d.anh, anhThem: d.anhThem?.length ? d.anhThem.map(a => NGUON + a) : undefined,
        }));
        return [...coSan, ...moi];
      }
    }
  } catch { /* chỉ dùng điểm có sẵn */ }
  return coSan;
}
