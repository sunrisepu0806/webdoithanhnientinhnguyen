import { cookies } from 'next/headers';
import { goiQuanTri } from '@/lib/thanh-vien-thu';
import { duocThu, traLoi } from '@/lib/thanh-vien-thu';

const COOKIE = 'tntn_thanh_vien';
const VIEC: Record<string, string> = {
  'dang-nhap': 'login', toi: 'me', 'dat-mat-khau': 'password', 'doi-mat-khau': 'change', quy: 'fee', 'quy-chon': 'fee-choice', 'quy-size': 'fee-size', 'dang-xuat': 'logout', 'dang-xuat-het': 'logout-all', 'thong-bao': 'notices', 'diem-danh': 'self-checkin',
  'quen-mat-khau': 'forgot', email: 'email', 'xac-nhan-email': 'confirm-email', 'xac-minh-email': 'verify-email', 'o-lai': 'renew', anh: 'photo', the: 'card', 'dang-ky-the': 'card-register',
  tuyen: 'recruit-info', 'tra-cuu-tuyen': 'recruit-lookup', 'xac-nhan-tuyen': 'recruit-confirm',
};
// Các việc cần đang đăng nhập
const CAN_PHIEN = new Set(['quy', 'quy-chon', 'quy-size', 'thong-bao', 'diem-danh', 'email', 'xac-minh-email', 'o-lai', 'anh', 'the', 'dang-ky-the']);

export async function POST(request: Request, { params }: { params: Promise<{ viec: string }> }) {
  const { viec } = await params;
  // Phải có Origin của chính trang này, để web khác không gửi yêu cầu thay người dùng
  if (!Object.hasOwn(VIEC, viec) || !duocThu(request) || !request.headers.has('origin')) return traLoi({ loi: 'Không tìm thấy.' }, 404);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return traLoi({ loi: 'Dữ liệu chưa hợp lệ.' }, 415);
  const chu = await request.text();
  // Đăng kí thẻ có thể kèm một ảnh nhỏ (tối đa 200 KB)
  if (chu.length > (viec === 'dang-ky-the' ? 300_000 : 4096)) return traLoi({ loi: 'Dữ liệu quá lớn.' }, 413);
  let vao: Record<string, unknown>;
  try { vao = Object(JSON.parse(chu)); } catch { return traLoi({ loi: 'Dữ liệu chưa hợp lệ.' }, 400); }

  const kho = await cookies();
  const phien = kho.get(COOKIE)?.value;
  if (viec === 'toi' && !phien) return traLoi({ nguoi: null });
  if (CAN_PHIEN.has(viec) && !phien) return traLoi({ loi: 'Phiên đăng nhập đã hết hạn. Bạn đăng nhập lại nhé.' }, 401);
  // Chỉ chuyển đúng các ô cần thiết. Xem thông tin chỉ dựa vào phiên, không nhận mã sinh viên từ trình duyệt.
  const gui = viec === 'dang-nhap' ? { identifier: vao.ten, password: vao.matKhau, remember: vao.nho === true }
    : viec === 'doi-mat-khau' ? { password: vao.matKhau }
    : viec === 'dat-mat-khau' ? { token: vao.link, password: vao.matKhau }
    : viec === 'quy-chon' ? { ky: vao.ky, khoan: vao.khoan, mua: vao.mua }
    : viec === 'quy-size' ? { ky: vao.ky, kieu: vao.kieu, size: vao.size }
    : viec === 'diem-danh' ? { ma: vao.ma }
    : viec === 'quen-mat-khau' ? { identifier: vao.ten }
    : viec === 'email' ? { email: vao.email, password: vao.matKhau }
    : viec === 'xac-minh-email' ? { email: vao.email }
    : viec === 'o-lai' ? { dot: vao.dot, chon: vao.chon }
    : viec === 'dang-ky-the' ? { anh: vao.anh, zoom: vao.zoom, x: vao.x, y: vao.y, ghiChu: vao.ghiChu }
    : viec === 'tra-cuu-tuyen' || viec === 'xac-nhan-tuyen' ? { mssv: vao.mssv, ma: vao.ma }
    : viec === 'xac-nhan-email' ? { token: vao.link } : {};

  const kq = await goiQuanTri(VIEC[viec], gui, phien);
  if (!kq) return traLoi({ loi: process.env.NODE_ENV === 'development' ? 'Chưa kết nối được trang quản trị thử. Hãy kiểm tra cổng 3001 và Firebase giả lập.' : 'Khu thành viên đang bận. Bạn thử lại sau ít phút nhé.' }, 503);
  if (kq.status >= 400) {
    if (kq.status === 401 && (viec === 'toi' || viec === 'doi-mat-khau' || CAN_PHIEN.has(viec) || viec.startsWith('dang-xuat'))) {
      kho.delete(COOKIE);
      if (viec === 'toi') return traLoi({ nguoi: null });
    }
    return traLoi({ loi: typeof kq.duLieu.error === 'string' ? kq.duLieu.error : 'Chưa xử lý được. Bạn thử lại nhé.', cho: kq.cho }, kq.status);
  }
  if (viec === 'dang-nhap') {
    if (phien) await goiQuanTri('logout', {}, phien); // không để lại phiên cũ của trình duyệt này
    if (!kq.duLieu.token) {
      // Đang dùng mật khẩu tạm: chưa có phiên, chỉ được đặt mật khẩu mới
      kho.delete(COOKIE);
      return traLoi({ doiMatKhau: kq.duLieu.changeToken });
    }
    kho.set(COOKIE, String(kq.duLieu.token), {
      httpOnly: true, sameSite: 'strict', path: '/', secure: process.env.NODE_ENV === 'production',
      // Không chọn duy trì đăng nhập thì cookie mất khi đóng trình duyệt; máy chủ vẫn tự hết hạn phiên
      ...(kq.duLieu.remember === true && { expires: new Date(Number(kq.duLieu.expiresAt)) }),
    });
    return traLoi({ ok: true });
  }
  if (viec === 'doi-mat-khau') return traLoi({ doiMatKhau: kq.duLieu.changeToken, nho: kq.duLieu.remember });
  if (viec.startsWith('quy')) return traLoi({ phieu: kq.duLieu.phieu });
  if (viec === 'diem-danh') return traLoi({ ketQua: kq.duLieu.ketQua });
  if (viec === 'email' || viec === 'xac-minh-email') return traLoi({ daGui: kq.duLieu.pendingEmail });
  if (viec === 'anh') {
    const anh = typeof kq.duLieu.anh === 'string' ? kq.duLieu.anh : null;
    return traLoi({ anh: anh && `data:${kq.duLieu.loai === 'image/jpeg' ? 'image/jpeg' : 'image/webp'};base64,${anh}` });
  }
  if (viec === 'the' || viec === 'dang-ky-the') {
    const a = kq.duLieu.anh as { anh?: unknown; loai?: unknown } | null;
    const anh = typeof a?.anh === 'string' ? `data:${a.loai === 'image/jpeg' ? 'image/jpeg' : 'image/webp'};base64,${a.anh}` : null;
    return traLoi({ the: kq.duLieu.the, dangKy: kq.duLieu.dangKy, anh, dot: kq.duLieu.dot });
  }
  if (viec === 'tuyen') return traLoi({ dot: kq.duLieu.dot ?? null });
  if (viec === 'tra-cuu-tuyen' || viec === 'xac-nhan-tuyen') return traLoi({ ketQua: kq.duLieu.ketQua });
  if (viec === 'thong-bao') return traLoi({ thongBao: Array.isArray(kq.duLieu.thongBao) ? kq.duLieu.thongBao : [] });
  if (viec === 'toi') return traLoi({ nguoi: kq.duLieu.user, baoCao: kq.duLieu.report });
  if (viec === 'o-lai') return traLoi({ chon: kq.duLieu.chon });
  if (viec.startsWith('dang-xuat')) kho.delete(COOKIE);
  return traLoi({ ok: true });
}
