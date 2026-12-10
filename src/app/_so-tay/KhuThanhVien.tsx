'use client';

import { useMemo, useState, type FormEvent, type ReactNode, type Ref } from 'react';
import { BookOpen, CalendarClock, CalendarDays, ChevronRight, CircleUserRound, Copy, ExternalLink, FileSpreadsheet, IdCard, KeyRound, LayoutDashboard, LogOut, MessageCircle, RefreshCw, Search, Users, Wallet } from 'lucide-react';
import { FANPAGE } from '../_trang-chu/noi-dung';
import SoHoChieu from './SoHoChieu';
import QuyThanhVien from './QuyThanhVien';
import ThongBaoThanhVien from './ThongBaoThanhVien';
import QuetQrDiemDanh from './QuetQrDiemDanh';
import AnhThanhVien, { useAnhCuaToi } from './AnhThanhVien';
import EmailThanhVien from './EmailThanhVien';
import TheThanhVien from './TheThanhVien';
import { CotMoc, LichMau, MaDiemDanh, MucTieu, ngay, soBuoi, soDiem, taiExcel, taoLichMau, xoaMucTieu, type HoatDong, type Nguoi, type NhomChat, type TraLoi } from './TienIchThanhVien';

export type { Nguoi };
export type BaoCao = { totalPoints: number; totalSessions: number; records: HoatDong[] } | null;
type Muc = (typeof MUC)[number][0];

const MUC = [
  ['tong-quan', 'Tổng quan', LayoutDashboard], ['hoat-dong', 'Hoạt động', CalendarDays], ['lich', 'Lịch', CalendarClock],
  ['ho-chieu', 'Hộ chiếu', BookOpen], ['quy', 'Quỹ', Wallet], ['the', 'Thẻ', IdCard], ['tai-khoan', 'Tài khoản', CircleUserRound],
] as const;
// Lịch còn là bản mẫu, chỉ hiện khi chạy thử trên máy. Quỹ trên web thật chỉ thu tay qua tổ trưởng.
const BAN_THU = process.env.NODE_ENV === 'development';
const MUC_HIEN = BAN_THU ? MUC : MUC.filter(([id]) => id !== 'lich');
const SO_GAN_DAY = 3;
const SO_THANG = 6;
const SO_MOI_LAN = 10;

// Chỉ để xem thử giao diện khi tài khoản giả chưa có điểm danh nào
const MAU: HoatDong[] = [
  ['2026-11-22', 'Sáng', 'Hoạt động mẫu 8'], ['2026-11-15', 'Chiều', 'Hoạt động mẫu 7'], ['2026-11-08', '', 'Công việc mảng mẫu 3', 2], ['2026-11-02', 'Sáng', 'Hoạt động mẫu 6'],
  ['2026-10-24', 'Chiều', 'Hoạt động mẫu 5'], ['2026-10-17', '', 'Công việc mảng mẫu 2', 1], ['2026-10-10', 'Sáng', 'Hoạt động mẫu 4'],
  ['2026-09-27', 'Sáng', 'Hoạt động mẫu 3'], ['2026-09-20', '', 'Công việc mảng mẫu 1', 1], ['2026-09-13', 'Chiều', 'Hoạt động mẫu 2'], ['2026-09-05', 'Sáng', 'Hoạt động mẫu 1'],
].map(([date, shift, name, mang]) => ({
  date: String(date), shift: String(shift), name: String(name), type: mang ? 'Công việc mảng' : 'Hoạt động Đội', units: Number(mang ?? 1), points: mang ? 0 : 10,
}));

const boDau = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().trim();
const thangCua = (h: HoatDong) => /^\d{4}-\d{2}/.test(h.date) ? h.date.slice(0, 7) : '';
const tenThang = (t: string) => `Tháng ${Number(t.slice(5))}/${t.slice(0, 4)}`;

const oNhap = 'min-h-12 w-full min-w-0 rounded-xl border-2 border-[#4a63a8] bg-white px-4 text-base text-slate-800 outline-none focus:border-[#1f45b5] focus:ring-4 focus:ring-[#4a6fd1]/50';
const nutChu = 'inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline disabled:opacity-60';

function DanhSach({ ds }: { ds: HoatDong[] }) {
  return (
    <ul className="divide-y divide-[#dbe4f8]">
      {ds.map((h, i) => (
        <li key={i} className="flex items-start justify-between gap-4 py-3.5 text-base leading-6">
          <div className="min-w-0">
            <p className="font-semibold break-words text-slate-800">{h.name}</p>
            <p className="text-slate-600">{[ngay(h.date), h.shift, h.type].filter(Boolean).join(' · ')}</p>
          </div>
          <p className="shrink-0 rounded-lg bg-[#f4f7fd] px-2.5 py-0.5 font-bold text-[#1f45b5] tabular-nums">{h.points ? `+${h.points} điểm` : `${h.units ?? 1} buổi`}</p>
        </li>
      ))}
    </ul>
  );
}

/** Soạn sẵn tin nhắn đủ thông tin để Ban Chấp hành tra cứu ngay. Trang không tự gửi gì đi. */
function BaoThieu({ nguoi, nutPhu }: { nguoi: Nguoi; nutPhu: string }) {
  const [ten, setTen] = useState('');
  const [ngayThieu, setNgayThieu] = useState('');
  const [baoLai, setBaoLai] = useState('');
  const tin = `Mình là ${nguoi.name || 'thành viên Đội'}, mã sinh viên ${nguoi.mssv}${nguoi.group && `, tổ ${nguoi.group}`}. Nhờ Ban Chấp hành kiểm tra giúp buổi điểm danh còn thiếu: ${ten.trim() || '(tên hoạt động)'}, ngày ${ngayThieu ? ngay(ngayThieu) : '(ngày tham gia)'}.`;

  async function chep(e: FormEvent) {
    e.preventDefault();
    if (!ten.trim() || !ngayThieu) return setBaoLai('Bạn nhập tên hoạt động và ngày tham gia nhé.');
    try {
      await navigator.clipboard.writeText(tin);
      setBaoLai('Đã chép. Bạn dán vào tin nhắn gửi Ban Chấp hành nhé.');
    } catch {
      setBaoLai('Trình duyệt chưa cho chép. Bạn giữ vào nội dung ở trên để chép nhé.');
    }
  }

  return (
    <details className="mt-6 rounded-2xl border-2 border-[#c9d6f5] bg-[#f4f7fd]">
      <summary className="flex min-h-14 cursor-pointer items-center px-4 text-lg font-bold text-[#1f45b5] sm:px-5">Thiếu một buổi điểm danh?</summary>
      <form onSubmit={chep} noValidate className="border-t-2 border-[#c9d6f5] p-4 sm:p-5">
        <p className="text-base leading-7 text-slate-700">Điền hai ô dưới đây, trang sẽ soạn tin nhắn để bạn chép và gửi. Trang không tự gửi.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_13rem]">
          <label className="block text-base font-semibold text-[#1f45b5]">Tên hoạt động
            <input value={ten} maxLength={120} onChange={e => { setTen(e.target.value); setBaoLai(''); }} className={`mt-1.5 font-normal ${oNhap}`} /></label>
          <label className="block text-base font-semibold text-[#1f45b5]">Ngày tham gia
            <input type="date" value={ngayThieu} onChange={e => { setNgayThieu(e.target.value); setBaoLai(''); }} className={`mt-1.5 font-normal ${oNhap}`} /></label>
        </div>
        <p className="mt-4 rounded-xl bg-white p-4 text-base leading-7 break-words text-slate-800 ring-1 ring-[#c9d6f5] select-text">{tin}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          <button type="submit" className={nutPhu}><Copy aria-hidden="true" size={20} /> Chép tin nhắn</button>
          <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className={nutChu}><MessageCircle aria-hidden="true" size={18} /> Mở fanpage của Đội</a>
        </div>
        <p role="status" className="mt-2 min-h-6 text-base leading-6 font-semibold text-[#17368f]">{baoLai}</p>
      </form>
    </details>
  );
}

/** Link nhóm chat của cả Đội, tổ, ban, mảng của bạn; Ban Chấp hành đặt trong trang quản trị. */
function NhomCuaBan({ ds, kieu }: { ds: NhomChat[]; kieu: string }) {
  if (!ds.length) return null;
  return (
    <section aria-labelledby="tieu-de-nhom" className="mt-6">
      <h3 id="tieu-de-nhom" className={`flex items-center gap-2 ${kieu}`}><Users aria-hidden="true" size={22} /> Nhóm của bạn</h3>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {ds.map(n => (
          <li key={n.link}>
            <a href={n.link} target="_blank" rel="noopener noreferrer" className="flex min-h-16 items-center justify-between gap-3 rounded-2xl border-2 border-[#c9d6f5] bg-[#f4f7fd] px-4 py-3 hover:border-[#1f45b5] hover:bg-white">
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-[#4a63a8]">{n.loai}</span>
                <span className="block text-base font-bold break-words text-slate-800">{n.ten}</span>
                {n.ghiChu && <span className="block text-sm leading-5 text-slate-600">{n.ghiChu}</span>}
              </span>
              <ExternalLink aria-hidden="true" size={20} className="shrink-0 text-[#1f45b5]" />
              <span className="sr-only">(mở trong thẻ mới)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

const HOI_DAP = [
  ['Mình vừa điểm danh nhưng chưa thấy?', 'Đợi khoảng 5 phút rồi bấm Cập nhật. Nếu vẫn thiếu, vào mục Hoạt động và mở phần “Thiếu một buổi điểm danh?”.'],
  ['Mình quên mật khẩu hoặc tài khoản bị người khác đổi?', 'Bấm “Quên mật khẩu?” ở trang đăng nhập, link đặt lại sẽ gửi về email bạn đã thêm ở mục này. Chưa có email thì liên hệ Ban Chấp hành để đặt lại về mã sinh viên, rồi đăng nhập và đặt mật khẩu mới ngay.'],
  ['Mình mất điện thoại hoặc quên đăng xuất?', 'Đăng nhập trên thiết bị khác, rồi bấm “Đăng xuất mọi thiết bị” trong mục này.'],
  ['Tên, mã sinh viên hoặc tổ chưa đúng?', 'Nhắn Ban Chấp hành để sửa. Thông tin này được lấy từ danh sách thành viên của Đội.'],
];

export default function KhuThanhVien({ chuDay, chuTay, nguoi, baoCao: baoCaoThat, dangGui, thongBao, tieuDe, taiLai, doiMatKhau, dangXuat }: {
  chuDay: string; chuTay: string; nguoi: Nguoi; baoCao: BaoCao; dangGui: boolean; thongBao: ReactNode; tieuDe: Ref<HTMLHeadingElement>;
  taiLai: () => void; doiMatKhau: () => void; dangXuat: (viec: 'dang-xuat' | 'dang-xuat-het') => void;
}) {
  const anh = useAnhCuaToi();
  const [muc, setMuc] = useState<Muc>('tong-quan');
  const [tim, setTim] = useState('');
  const [thang, setThang] = useState('');
  const [loai, setLoai] = useState('');
  const [hien, setHien] = useState(SO_MOI_LAN);
  const [chonMau, setChonMau] = useState(false);
  const [taiFile, setTaiFile] = useState<'' | 'dang-tai' | 'xong' | 'loi'>('');
  // Lựa chọn ở các phần mẫu chỉ giữ trong bộ nhớ, mất khi tải lại trang
  const [lich] = useState(taoLichMau);
  const [traLoi, setTraLoi] = useState<Record<string, TraLoi | undefined>>({});

  const chuaCo = !!baoCaoThat && !baoCaoThat.records.length;
  const xemMau = chonMau && chuaCo;
  const baoCao = xemMau ? { totalPoints: soDiem(MAU), totalSessions: soBuoi(MAU), records: MAU } : baoCaoThat;
  const tatCa = useMemo(() => xemMau ? MAU : baoCaoThat?.records ?? [], [xemMau, baoCaoThat]);

  const theoThang = useMemo(() => {
    const dem = new Map<string, number>();
    for (const h of tatCa) if (thangCua(h)) dem.set(thangCua(h), (dem.get(thangCua(h)) ?? 0) + (h.units ?? 1));
    return [...dem].sort(([a], [b]) => b.localeCompare(a));
  }, [tatCa]);
  const nhieuNhat = Math.max(1, ...theoThang.slice(0, SO_THANG).map(([, n]) => n));
  const cacLoai = [...new Set(tatCa.map(h => h.type))];
  // Bỏ qua bộ lọc không còn trong dữ liệu, ví dụ sau khi tắt dữ liệu mẫu
  const thangLoc = theoThang.some(([t]) => t === thang) ? thang : '';
  const loaiLoc = cacLoai.includes(loai) ? loai : '';
  const khop = tatCa.filter(h => (!thangLoc || thangCua(h) === thangLoc) && (!loaiLoc || h.type === loaiLoc) && boDau(h.name).includes(boDau(tim)));
  const loc = (doi: () => void) => { doi(); setHien(SO_MOI_LAN); setTaiFile(''); };
  async function xuatExcel() {
    setTaiFile('dang-tai');
    try {
      await taiExcel(nguoi, khop, xemMau);
      setTaiFile('xong');
    } catch {
      setTaiFile('loi');
    }
  }
  const thoat = (viec: 'dang-xuat' | 'dang-xuat-het') => { xoaMucTieu(); dangXuat(viec); };
  const moHoatDong = (t: string) => loc(() => { setTim(''); setLoai(''); setThang(t); setMuc('hoat-dong'); });

  const h2 = `text-2xl leading-tight font-extrabold text-[#1f45b5] outline-none sm:text-3xl ${chuDay}`;
  const h3 = `text-xl font-extrabold text-[#1f45b5] ${chuDay}`;
  const nutPhu = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-[#1f45b5] bg-white px-5 text-lg font-bold text-[#1f45b5] transition-colors hover:bg-[#f4f7fd] disabled:opacity-60 ${chuDay}`;
  const trong = !baoCao ? <p className="mt-4 text-base leading-7 text-slate-700">Chưa tải được phần điểm danh. Bạn bấm Cập nhật để thử lại nhé.</p>
    : !tatCa.length ? (
      <div className="mt-4 rounded-2xl bg-[#f4f7fd] p-5 text-base leading-7 text-slate-700">
        <p>Chưa có hoạt động nào được ghi nhận. Sau khi bạn được điểm danh, buổi đó sẽ hiện ở đây.</p>
        {BAN_THU && <button type="button" onClick={() => setChonMau(true)} className={`mt-2 ${nutChu}`}>Xem thử với dữ liệu mẫu</button>}
      </div>
    ) : null;

  const rong = muc === 'ho-chieu';
  return (
    <div className={`mx-auto grid max-w-6xl items-start gap-5 lg:gap-6 ${rong ? '' : 'lg:grid-cols-[19rem_minmax(0,1fr)]'}`}>
      <div className={`grid min-w-0 gap-4 ${rong ? '' : 'lg:sticky lg:top-6'}`}>
        <section aria-labelledby="tieu-de-dang-nhap" className="rounded-3xl bg-[#1f45b5] p-5 text-white sm:p-6">
          <div className="flex items-center gap-4">
            <AnhThanhVien anh={anh} ten={nguoi.name || nguoi.mssv} className="size-16 shrink-0 rounded-full border-[3px] border-white bg-white sm:size-20" />
            <div className="min-w-0">
              <h1 ref={tieuDe} id="tieu-de-dang-nhap" tabIndex={-1} className={`text-2xl leading-tight font-extrabold break-words outline-none sm:text-3xl ${chuDay}`}>Chào {nguoi.name || nguoi.mssv}!</h1>
              <p className="mt-1 text-base leading-6 text-sky-100">{nguoi.mssv}{nguoi.group && ` · Tổ ${nguoi.group}`}</p>
            </div>
          </div>
          {baoCao && (
            <dl className="mt-4 grid grid-cols-2 gap-3">
              {[['Tổng điểm', baoCao.totalPoints], ['Số buổi', baoCao.totalSessions]].map(([nhan, so]) => (
                <div key={nhan} className="rounded-2xl bg-white px-4 py-2.5"><dt className="text-base text-slate-700">{nhan}</dt><dd className={`text-3xl leading-tight font-extrabold text-[#1f45b5] tabular-nums ${chuDay}`}>{so}</dd></div>
              ))}
            </dl>
          )}
          <MaDiemDanh nguoi={nguoi} chuDay={chuDay} />
          <QuetQrDiemDanh chuDay={chuDay} xongThi={taiLai} hetPhien={taiLai} />
        </section>
        <nav aria-label="Khu thành viên" className={`grid gap-1 rounded-2xl border-2 border-[#c9d6f5] bg-white p-1.5 ${BAN_THU ? 'grid-cols-4' : 'grid-cols-3'} ${rong ? (BAN_THU ? 'lg:grid-cols-7' : 'lg:grid-cols-6') : 'lg:grid-cols-1'}`}>
          {MUC_HIEN.map(([id, ten, Hinh]) => (
            <button key={id} type="button" aria-current={muc === id ? 'page' : undefined} onClick={() => setMuc(id)}
              className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-base font-bold transition-colors lg:min-h-12 lg:flex-row lg:gap-2.5 lg:px-3 ${rong ? '' : 'lg:justify-start lg:text-lg'} ${muc === id ? 'bg-[#dbe4f8] text-[#17368f]' : 'text-[#1f45b5] hover:bg-[#f4f7fd]'}`}>
              <Hinh aria-hidden="true" size={22} className="shrink-0" /> {ten}
            </button>
          ))}
        </nav>
      </div>

      <section aria-labelledby="tieu-de-muc" className={`min-w-0 overflow-x-clip rounded-3xl border-2 border-[#c9d6f5] bg-white ${rong ? 'p-4 sm:p-6' : 'p-5 sm:p-8'}`}>
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <h2 id="tieu-de-muc" className={h2}>{MUC.find(([id]) => id === muc)?.[1]}</h2>
          <button type="button" disabled={dangGui} onClick={taiLai} className={nutChu}><RefreshCw aria-hidden="true" size={18} /> Cập nhật</button>
        </div>
        {thongBao}
        {xemMau && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 rounded-xl bg-[#fff4d6] px-4 py-2 text-base leading-6 text-[#5c3800]">
            <p><strong>Đang xem dữ liệu mẫu.</strong> Đây không phải điểm danh của bạn.</p>
            <button type="button" onClick={() => setChonMau(false)} className="min-h-11 font-bold underline underline-offset-4">Tắt dữ liệu mẫu</button>
          </div>
        )}

        {muc === 'tong-quan' && !nguoi.email && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-2xl bg-[#e8eefc] px-4 py-3 text-base leading-6 text-[#1f3a8a]">
            <p>{nguoi.pendingEmail ? <><strong>Chờ xác nhận email.</strong> Mở email {nguoi.pendingEmail} và bấm link.</> : <><strong>Thêm email</strong> để tự lấy lại mật khẩu khi quên.</>}</p>
            <button type="button" onClick={() => setMuc('tai-khoan')} className="min-h-11 font-bold underline underline-offset-4">{nguoi.pendingEmail ? 'Gửi lại' : 'Thêm ngay'}</button>
          </div>
        )}
        {muc === 'tong-quan' && <NhomCuaBan ds={nguoi.nhom ?? []} kieu={h3} />}
        {muc === 'tong-quan' && <ThongBaoThanhVien mssv={nguoi.mssv} kieu={h3} hetPhien={taiLai} />}
        {muc === 'tong-quan' && (trong ?? (
          <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div>
              <h3 className={h3}>Số buổi theo tháng</h3>
              <ul className="mt-2">
                {theoThang.slice(0, SO_THANG).map(([t, n]) => (
                  <li key={t}>
                    <button type="button" onClick={() => moHoatDong(t)} aria-label={`${tenThang(t)}: ${n} buổi, xem danh sách`} className="block min-h-14 w-full rounded-xl px-2 py-2 text-left hover:bg-[#f4f7fd]">
                      <span className="flex items-center justify-between gap-3 text-base text-slate-800"><span>{tenThang(t)}</span><span className="flex items-center gap-1 font-bold text-[#1f45b5] tabular-nums">{n} buổi <ChevronRight aria-hidden="true" size={18} /></span></span>
                      <span aria-hidden="true" className="mt-1.5 block h-2 rounded-full bg-[#dbe4f8]"><span className="block h-full rounded-full bg-[#16883f]" style={{ width: `${Math.min(100, Math.max(0, n / nhieuNhat * 100))}%` }} /></span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-base leading-7 text-slate-700">{cacLoai.map(l => `${l}: ${soBuoi(tatCa.filter(h => h.type === l))} buổi`).join(' · ')}</p>
            </div>
            <div>
              <h3 className={h3}>Gần đây</h3>
              <DanhSach ds={tatCa.slice(0, SO_GAN_DAY)} />
              <button type="button" onClick={() => moHoatDong('')} className={nutChu}>Xem tất cả hoạt động <ChevronRight aria-hidden="true" size={18} /></button>
            </div>
            <MucTieu diem={baoCao!.totalPoints} kieu={h3} />
            <CotMoc buoi={baoCao!.totalSessions} kieu={h3} />
          </div>
        ))}

        {muc === 'lich' && <LichMau ds={lich} traLoi={traLoi} doi={(id, t) => setTraLoi(cu => ({ ...cu, [id]: t }))} />}

        {muc === 'ho-chieu' && (trong ?? (
          <div className="mt-5">
            <SoHoChieu key={xemMau ? 'mau' : 'that'} ds={tatCa.map(h => ({ ...h, shift: h.shift ?? '', units: h.units ?? 1 }))} chuDay={chuDay} chuTay={chuTay} thongTin={
              <div>
                <p className={`text-base font-bold text-[#4a63a8] ${chuDay}`}>{xemMau ? 'Hộ chiếu với con dấu mẫu' : 'Hộ chiếu tình nguyện'}</p>
                <AnhThanhVien anh={anh} ten={nguoi.name || nguoi.mssv} className="mt-4 aspect-[3/4] w-24 rounded-xl border-2 border-[#c9d6f5] bg-white" />
                <p className={`mt-6 text-3xl leading-tight font-extrabold break-words text-[#1f45b5] ${chuDay}`}>{nguoi.name || nguoi.mssv}</p>
                <dl className="mt-6 grid gap-4 text-base">
                  {[['Số hộ chiếu', nguoi.mssv], ['Tổ', nguoi.group || 'Chưa có'], ['Đã tham gia', `${baoCao!.totalSessions} buổi`]].map(([nhan, so]) => (
                    <div key={nhan}><dt className="text-slate-600">{nhan}</dt><dd className="text-lg font-bold text-[#1f45b5] tabular-nums">{so}</dd></div>
                  ))}
                </dl>
                <p className={`mt-6 border-t-2 border-dashed border-[#c9d6f5] pt-5 text-5xl leading-none font-extrabold text-[#1f45b5] ${chuDay}`}>{baoCao!.totalPoints}<span className="ml-1.5 text-xl">điểm</span></p>
              </div>
            } />
          </div>
        ))}

        {muc === 'quy' && <QuyThanhVien kieu={h3} />}

        {muc === 'the' && <TheThanhVien kieu={h3} hetPhien={taiLai} />}

        {muc === 'hoat-dong' && (
          <>
            {trong ?? (
              <>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_12rem_13rem]">
                  <label className="relative block sm:col-span-2 xl:col-span-1">
                    <span className="sr-only">Tìm hoạt động</span>
                    <Search aria-hidden="true" size={20} className="absolute top-3.5 left-4 text-[#4a63a8]" />
                    <input type="search" value={tim} onChange={e => loc(() => setTim(e.target.value))} placeholder="Tìm tên hoạt động" className={`pl-12 ${oNhap}`} />
                  </label>
                  <select aria-label="Lọc theo tháng" value={thangLoc} onChange={e => loc(() => setThang(e.target.value))} className={oNhap}>
                    <option value="">Tất cả các tháng</option>{theoThang.map(([t]) => <option key={t} value={t}>{tenThang(t)}</option>)}
                  </select>
                  <select aria-label="Lọc theo loại" value={loaiLoc} onChange={e => loc(() => setLoai(e.target.value))} className={oNhap}>
                    <option value="">Tất cả các loại</option>{cacLoai.map(l => <option key={l}>{l}</option>)}
                  </select>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4">
                  <p role="status" className="text-base leading-6 text-slate-700">{khop.length ? `${soBuoi(khop)} buổi, ${soDiem(khop)} điểm` : 'Không có hoạt động nào phù hợp.'}</p>
                  <button type="button" disabled={!khop.length || taiFile === 'dang-tai'} onClick={() => void xuatExcel()} className={nutChu}><FileSpreadsheet aria-hidden="true" size={18} /> {taiFile === 'dang-tai' ? 'Đang tạo file…' : 'Tải Excel'}</button>
                </div>
                <div role="status">{(taiFile === 'xong' || taiFile === 'loi') && <p className={`text-base leading-6 font-semibold ${taiFile === 'xong' ? 'text-[#13703a]' : 'text-[#b42318]'}`}>{taiFile === 'xong' ? 'Đã tạo file theo danh sách đang lọc.' : 'Chưa tạo được file. Bạn thử lại nhé.'}</p>}</div>
                <DanhSach ds={khop.slice(0, hien)} />
                {khop.length > hien && <button type="button" onClick={() => setHien(hien + SO_MOI_LAN)} className={`mt-3 w-full ${nutPhu}`}>Xem thêm {Math.min(SO_MOI_LAN, khop.length - hien)} hoạt động</button>}
              </>
            )}
            <BaoThieu nguoi={nguoi} nutPhu={nutPhu} />
          </>
        )}

        {muc === 'tai-khoan' && (
          <>
            <dl className="mt-4 divide-y divide-[#dbe4f8] border-y border-[#dbe4f8] text-base leading-6">
              {[['Họ và tên', nguoi.name], ['Mã sinh viên', nguoi.mssv], ['Tổ', nguoi.group], ['Email', nguoi.email]].map(([nhan, so]) => (
                <div key={nhan} className="grid gap-x-4 py-3 sm:grid-cols-[10rem_minmax(0,1fr)]"><dt className="text-slate-600">{nhan}</dt><dd className="font-semibold break-words text-slate-800">{so || 'Chưa có'}</dd></div>
              ))}
            </dl>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button type="button" disabled={dangGui} onClick={doiMatKhau} className={nutPhu}><KeyRound aria-hidden="true" size={20} /> Đổi mật khẩu</button>
              <button type="button" disabled={dangGui} onClick={() => thoat('dang-xuat')} className={nutPhu}><LogOut aria-hidden="true" size={20} /> Đăng xuất</button>
            </div>
            <button type="button" disabled={dangGui} onClick={() => thoat('dang-xuat-het')} className={`mt-2 ${nutChu}`}>Đăng xuất mọi thiết bị</button>
            <EmailThanhVien key={nguoi.email ?? ''} nguoi={nguoi} kieu={h3} nutPhu={nutPhu} hetPhien={taiLai} />

            <h3 className={`mt-6 ${h3}`}>Cần giúp?</h3>
            <div className="mt-2 divide-y divide-[#dbe4f8] border-y border-[#dbe4f8]">
              {HOI_DAP.map(([hoi, dap]) => (
                <details key={hoi} className="group">
                  <summary className="flex min-h-12 cursor-pointer items-center gap-2 py-2 text-base font-semibold text-[#1f45b5]"><ChevronRight aria-hidden="true" size={18} className="shrink-0 group-open:rotate-90" /> {hoi}</summary>
                  <p className="pb-4 pl-6.5 text-base leading-7 text-slate-700">{dap}</p>
                </details>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
