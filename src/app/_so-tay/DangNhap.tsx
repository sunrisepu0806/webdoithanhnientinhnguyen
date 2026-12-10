'use client';

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowLeft, Circle, CircleAlert, CircleCheck, Eye, EyeOff, FlaskConical, LoaderCircle, LogIn, MessageCircle } from 'lucide-react';
import { FANPAGE } from '../_trang-chu/noi-dung';
import KhuThanhVien, { type BaoCao, type Nguoi } from './KhuThanhVien';
import XacNhanEmail from './XacNhanEmail';
import XacNhanOLai from './XacNhanOLai';
import { BiaHoChieu } from './SoHoChieu';
import DiemDanhQR from './DiemDanhQR';

// Gọi máy chủ web chính; máy chủ này gọi trang quản trị bằng khóa riêng (trên máy: trang quản trị dùng Firebase giả lập).
// Trang này chỉ cho thành viên xem thông tin của mình; mọi quyền quản lý nằm ở trang quản trị.
// Máy chủ kiểm tra mật khẩu, số lần thử và phiên. Trình duyệt không giữ mật khẩu hay mã phiên.
type KetQua = { doiMatKhau?: string; nho?: boolean; loi?: string; cho?: number; nguoi?: Nguoi | null; baoCao?: BaoCao };
type Buoc = 'dang-mo' | 'dang-nhap' | 'quen' | 'mat-khau-cu' | 'dat-moi' | 'xong';

const TOI_THIEU = 10;
const BAN_THU = process.env.NODE_ENV === 'development';

async function goi(viec: string, duLieu: Record<string, string | boolean> = {}): Promise<KetQua> {
  try {
    const res = await fetch(`/api/thanh-vien/${viec}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(duLieu) });
    const kq = await res.json() as KetQua;
    return res.ok ? kq : { ...kq, loi: kq.loi || 'Chưa xử lý được. Bạn thử lại nhé.' };
  } catch {
    return { loi: 'Không kết nối được. Bạn thử lại nhé.' };
  }
}

const oNhap = 'h-14 w-full rounded-xl border-2 border-[#4a63a8] bg-white px-4 text-lg text-slate-800 outline-none focus:border-[#1f45b5] focus:ring-4 focus:ring-[#4a6fd1]/50 aria-invalid:border-[#b42318]';

function BaoLoi({ id, children }: { id: string; children: ReactNode }) {
  return <p id={id} role="alert" className="mt-4 flex items-start gap-2 rounded-xl bg-[#fff4f2] px-4 py-3 text-base leading-6 font-semibold text-[#b42318]"><CircleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0" /> {children}</p>;
}

function OMatKhau({ id, nhan, giaTri, doi, hien, doiHien, loi, moTa, goiY, moi = false }: {
  id: string; nhan: string; giaTri: string; doi: (v: string) => void; hien: boolean; doiHien: () => void; loi: boolean; moTa?: string; goiY?: string; moi?: boolean;
}) {
  return (
    <div className="mt-5">
      <label htmlFor={id} className="block text-base font-semibold text-[#1f45b5]">{nhan}</label>
      <div className="relative mt-1.5">
        <input id={id} type={hien ? 'text' : 'password'} value={giaTri} onChange={e => doi(e.target.value)} maxLength={128} autoCapitalize="none" autoCorrect="off" spellCheck={false}
          autoComplete={moi ? 'new-password' : 'current-password'} enterKeyHint="go" aria-invalid={loi} aria-describedby={[goiY && `${id}-goi-y`, moTa].filter(Boolean).join(' ') || undefined} className={`pr-16 ${oNhap}`} />
        <button type="button" onClick={doiHien} aria-label={`${hien ? 'Ẩn' : 'Hiện'} mật khẩu`}
          className="absolute inset-y-0.5 right-0.5 grid w-13 place-items-center rounded-xl text-[#1f45b5] hover:bg-[#f4f7fd]">
          {hien ? <EyeOff aria-hidden="true" size={22} /> : <Eye aria-hidden="true" size={22} />}
        </button>
      </div>
      {goiY && <p id={`${id}-goi-y`} className="mt-2 text-base leading-6 text-slate-700">{goiY}</p>}
    </div>
  );
}

export default function DangNhap({ chuDay, chuTay }: { chuDay: string; chuTay: string }) {
  const [buoc, setBuoc] = useState<Buoc>('dang-mo');
  const [ten, setTen] = useState('');
  const [matKhau, setMatKhau] = useState('');
  const [moi, setMoi] = useState('');
  const [nhapLai, setNhapLai] = useState('');
  const [nho, setNho] = useState(false);
  const [hien, setHien] = useState(false); // hai ô mật khẩu mới cùng ẩn hoặc hiện
  const [loi, setLoi] = useState('');
  const [thongBao, setThongBao] = useState('');
  const [conCho, setConCho] = useState(0);
  const [dangGui, setDangGui] = useState(false);
  const [nguoi, setNguoi] = useState<Nguoi | null>(null);
  // Báo thành công trong khu thành viên tự ẩn, để không dính mãi ở mọi mục
  const daVao = !!nguoi;
  useEffect(() => {
    if (!thongBao || !daVao) return;
    const hen = setTimeout(() => setThongBao(''), 5000);
    return () => clearTimeout(hen);
  }, [thongBao, daVao]);
  const [baoCao, setBaoCao] = useState<BaoCao>(null);
  const khoaGui = useRef(false);
  const link = useRef(''); // mã để đặt mật khẩu mới, chỉ giữ trong bộ nhớ
  const [lanDau, setLanDau] = useState(false);
  const [tenSau, setTenSau] = useState(''); // đặt mật khẩu xong thì đăng nhập luôn bằng tên này
  // Mã QR hoạt động vừa quét (?diem-danh=…), giữ trong bộ nhớ đến khi điểm danh xong
  const [maQr, setMaQr] = useState('');
  const [daGuiQuen, setDaGuiQuen] = useState(false);
  const tieuDe = useRef<HTMLHeadingElement>(null);
  const daChuyen = useRef(false);

  useEffect(() => {
    if (daChuyen.current) tieuDe.current?.focus();
  }, [buoc]);

  useEffect(() => {
    if (!conCho) return;
    const hen = setTimeout(() => {
      setConCho(conCho - 1);
      if (conCho === 1) setLoi('');
    }, 1000);
    return () => clearTimeout(hen);
  }, [conCho]);

  function sang(b: Buoc) {
    daChuyen.current = true;
    setLoi('');
    setThongBao('');
    setMatKhau('');
    setMoi('');
    setNhapLai('');
    setHien(false);
    setBuoc(b);
  }

  useEffect(() => {
    let bo = false;
    // Link có dạng #dat-mat-khau=…: phần sau dấu # không gửi lên máy chủ, và được xóa khỏi thanh địa chỉ ngay
    function docLink() {
      const ma = /^#dat-mat-khau=([\w-]+)$/.exec(location.hash)?.[1];
      if (!ma) return false;
      link.current = ma;
      setLanDau(false);
      setTenSau('');
      history.replaceState(history.state, '', location.pathname);
      sang('dat-moi');
      return true;
    }
    const hen = setTimeout(async () => {
      if (docLink()) return;
      // Link xác nhận email (#xac-nhan-email=…): xác nhận xong mới kiểm tra phiên
      const xacNhan = /^#xac-nhan-email=([\w-]+)$/.exec(location.hash)?.[1];
      let baoEmail: KetQua | null = null;
      if (xacNhan) {
        history.replaceState(history.state, '', location.pathname);
        baoEmail = await goi('xac-nhan-email', { link: xacNhan });
        if (bo) return;
      }
      const qr = new URLSearchParams(location.search).get('diem-danh');
      if (qr) {
        // Bỏ mã khỏi thanh địa chỉ để tải lại trang hay chia sẻ link không mang theo mã
        if (/^[\w.-]{1,80}$/.test(qr)) setMaQr(qr);
        history.replaceState(history.state, '', location.pathname);
      }
      const kq = await goi('toi');
      if (bo || link.current) return;
      if (kq.nguoi) { setNguoi(kq.nguoi); setBaoCao(kq.baoCao ?? null); setBuoc('xong'); }
      else { setBuoc('dang-nhap'); setLoi(kq.loi ?? ''); }
      if (baoEmail) {
        if (baoEmail.loi) setLoi(baoEmail.loi);
        else setThongBao(kq.nguoi ? 'Đã xác nhận email. Từ giờ, quên mật khẩu thì link đặt lại gửi về email này.' : 'Đã xác nhận email. Bạn đăng nhập nhé.');
      }
    });
    // Trang đang mở mà bấm link vào đúng tab này (chỉ đổi phần sau dấu #)
    async function doiHash() {
      if (docLink()) return;
      const xacNhan = /^#xac-nhan-email=([\w-]+)$/.exec(location.hash)?.[1];
      if (!xacNhan) return;
      history.replaceState(history.state, '', location.pathname);
      const bao = await goi('xac-nhan-email', { link: xacNhan });
      if (bo) return;
      const kq = await goi('toi');
      if (bo || link.current) return;
      if (kq.nguoi) { setNguoi(kq.nguoi); setBaoCao(kq.baoCao ?? null); setBuoc('xong'); }
      if (bao.loi) setLoi(bao.loi);
      else setThongBao(kq.nguoi ? 'Đã xác nhận email. Từ giờ, quên mật khẩu thì link đặt lại gửi về email này.' : 'Đã xác nhận email. Bạn đăng nhập nhé.');
    }
    const nghe = () => void doiHash();
    window.addEventListener('hashchange', nghe);
    return () => { bo = true; clearTimeout(hen); window.removeEventListener('hashchange', nghe); };
  }, []);

  /** Chặn bấm hai lần khi yêu cầu trước chưa xong. */
  async function gui(viec: () => Promise<void>) {
    if (khoaGui.current) return;
    khoaGui.current = true;
    setDangGui(true);
    setLoi('');
    setThongBao('');
    try { await viec(); } finally { khoaGui.current = false; setDangGui(false); }
  }

  function dangNhap(e: FormEvent) {
    e.preventDefault();
    if (conCho) return;
    if (!ten.trim() || !matKhau) {
      setLoi(ten.trim() ? 'Bạn nhập mật khẩu nhé.' : 'Bạn nhập mã sinh viên nhé.');
      return document.getElementById(ten.trim() ? 'mat-khau' : 'ten-dang-nhap')?.focus();
    }
    void gui(async () => {
      const kq = await goi('dang-nhap', { ten, matKhau, nho });
      if (kq.loi) {
        // Giữ mã sinh viên, chỉ cần nhập lại mật khẩu
        setMatKhau('');
        document.getElementById('mat-khau')?.focus();
        setConCho(kq.cho ?? 0);
        return setLoi(kq.loi);
      }
      if (kq.doiMatKhau) {
        link.current = kq.doiMatKhau;
        setLanDau(true);
        setTenSau(ten);
        return sang('dat-moi');
      }
      await moTaiKhoan();
    });
  }

  async function moTaiKhoan() {
    const toi = await goi('toi');
    if (!toi.nguoi) {
      sang('dang-nhap');
      return setLoi(toi.loi ?? 'Phiên đăng nhập đã thay đổi. Bạn đăng nhập lại nhé.');
    }
    setNguoi(toi.nguoi);
    setBaoCao(toi.baoCao ?? null);
    sang('xong');
  }

  function doiMatKhau(e: FormEvent) {
    e.preventDefault();
    if (conCho) return;
    if (!matKhau) return setLoi('Bạn nhập mật khẩu hiện tại nhé.');
    void gui(async () => {
      const kq = await goi('doi-mat-khau', { matKhau });
      if (kq.loi || !kq.doiMatKhau) {
        if ((await goi('toi')).nguoi === null) {
          setNguoi(null);
          sang('dang-nhap');
          return setLoi('Phiên đăng nhập đã hết hạn. Bạn đăng nhập lại nhé.');
        }
        setMatKhau('');
        setConCho(kq.cho ?? 0);
        return setLoi(kq.loi ?? 'Chưa xử lý được. Bạn thử lại nhé.');
      }
      link.current = kq.doiMatKhau;
      setLanDau(false);
      setTenSau(nguoi?.mssv ?? '');
      setNho(kq.nho === true);
      sang('dat-moi');
    });
  }

  const dieuKien = [
    { chu: `Có ít nhất ${TOI_THIEU} ký tự`, dat: moi.length >= TOI_THIEU, loi: `Mật khẩu mới cần ít nhất ${TOI_THIEU} ký tự.` },
    ...(tenSau ? [{ chu: 'Khác mã sinh viên', dat: !!moi && moi.trim().toLowerCase() !== tenSau.trim().toLowerCase(), loi: 'Mật khẩu mới phải khác mã sinh viên.' }] : []),
    { chu: 'Hai ô giống nhau', dat: !!moi && moi === nhapLai, loi: 'Hai ô mật khẩu chưa giống nhau.' },
  ];

  function datMoi(e: FormEvent) {
    e.preventDefault();
    const thieu = dieuKien.find(d => !d.dat);
    if (thieu) return setLoi(thieu.loi);
    void gui(async () => {
      const kq = await goi('dat-mat-khau', { link: link.current, matKhau: moi });
      if (kq.loi) return setLoi(kq.loi);
      link.current = '';
      setNguoi(null);
      if (tenSau && !(await goi('dang-nhap', { ten: tenSau, matKhau: moi, nho })).loi) {
        await moTaiKhoan();
        return setThongBao('Đã lưu mật khẩu mới.');
      }
      sang('dang-nhap');
      setThongBao('Đã lưu mật khẩu. Bạn đăng nhập nhé.');
    });
  }

  function quenMatKhau(e: FormEvent) {
    e.preventDefault();
    if (!ten.trim()) { setLoi('Bạn nhập mã sinh viên hoặc email nhé.'); return document.getElementById('ten-quen')?.focus(); }
    void gui(async () => {
      const kq = await goi('quen-mat-khau', { ten });
      if (kq.loi) { setConCho(kq.cho ?? 0); return setLoi(kq.loi); }
      setDaGuiQuen(true);
    });
  }

  function dangXuat(viec: 'dang-xuat' | 'dang-xuat-het') {
    void gui(async () => {
      const kq = await goi(viec);
      // Phiên đã hết hạn thì coi như đã đăng xuất; lỗi khác thì giữ nguyên để thử lại
      if (kq.loi && (await goi('toi')).nguoi !== null) return setLoi(kq.loi);
      setNguoi(null);
      setBaoCao(null);
      setTen('');
      setNho(false);
      sang('dang-nhap');
    });
  }

  function taiLai() {
    void gui(async () => {
      const kq = await goi('toi');
      if (kq.loi) return setLoi(kq.loi);
      if (kq.nguoi) { setNguoi(kq.nguoi); setBaoCao(kq.baoCao ?? null); return setThongBao('Đã cập nhật.'); }
      setNguoi(null);
      setBaoCao(null);
      sang('dang-nhap');
      setLoi('Phiên đăng nhập đã hết hạn. Bạn đăng nhập lại nhé.');
    });
  }

  const doiO = (dat: (v: string) => void) => (v: string) => { dat(v); if (!conCho) setLoi(''); };
  const nutChinh = `inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#1f45b5] px-6 text-xl font-bold text-white transition-colors hover:bg-[#17368f] disabled:bg-[#4a63a8] ${chuDay}`;
  const nutChu = 'inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline disabled:opacity-60';
  const kieuTieuDe = `text-3xl leading-tight font-extrabold text-[#1f45b5] outline-none sm:text-4xl ${chuDay}`;
  const baoXong = thongBao && <p role="status" className="mt-4 rounded-xl bg-[#dff3e4] px-4 py-3 text-base font-semibold text-[#13703a]">{thongBao}</p>;
  const moTaLoi = loi ? 'loi-dang-nhap' : undefined;
  const oLoi = !!loi && !conCho;
  const anHien = { hien, doiHien: () => setHien(!hien) };
  const banThu = BAN_THU && (
    <p className="mb-5 flex items-center gap-2.5 rounded-xl bg-[#fff4d6] px-4 py-3 text-base leading-6 text-[#5c3800]">
      <FlaskConical aria-hidden="true" size={20} className="shrink-0" /> <span><strong>Bản thử trên máy.</strong> Chỉ dùng tài khoản và mật khẩu giả.</span>
    </p>
  );

  // Thành viên mới chưa xác nhận email: chỉ hiện bước xác nhận, chưa vào khu thành viên
  if (buoc === 'xong' && nguoi?.canXacNhanEmail) return (
    <div className="px-4 py-5 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-6xl">{banThu}</div>
      <div className="mx-auto max-w-xl">{baoXong}{loi && <BaoLoi id="loi-dang-nhap">{loi}</BaoLoi>}</div>
      <XacNhanEmail key={nguoi.pendingEmail ?? ''} nguoi={nguoi} chuDay={chuDay} tieuDe={tieuDe} dangGui={dangGui} taiLai={taiLai} dangXuat={() => dangXuat('dang-xuat')} />
    </div>
  );

  // Đợt lọc thành viên đang mở: bạn cũ phải trả lời có tiếp tục ở Đội không rồi mới vào khu thành viên
  if (buoc === 'xong' && nguoi?.hoiOLai) return (
    <div className="px-4 py-5 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-6xl">{banThu}</div>
      <XacNhanOLai key={nguoi.hoiOLai.chon} nguoi={nguoi} hoi={nguoi.hoiOLai} chuDay={chuDay} tieuDe={tieuDe} dangGui={dangGui} taiLai={taiLai} dangXuat={() => dangXuat('dang-xuat')} />
    </div>
  );

  if (buoc === 'xong' && nguoi) return (
    <div className="px-4 py-5 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-6xl">{banThu}</div>
      {maQr && <DiemDanhQR ma={maQr} chuDay={chuDay} bo={() => setMaQr('')} xongThi={taiLai} hetPhien={taiLai} />}
      <KhuThanhVien chuDay={chuDay} chuTay={chuTay} nguoi={nguoi} baoCao={baoCao} dangGui={dangGui} tieuDe={tieuDe} taiLai={taiLai}
        thongBao={<>{baoXong}{loi && <BaoLoi id="loi-dang-nhap">{loi}</BaoLoi>}</>}
        doiMatKhau={() => sang('mat-khau-cu')} dangXuat={dangXuat} />
    </div>
  );

  return (
    <div className="px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-lg md:max-w-4xl">
        {banThu}
        <div className="grid overflow-hidden rounded-3xl border-[3px] border-[#1f45b5] bg-white md:grid-cols-[18rem_minmax(0,1fr)]">
          <div className="hidden md:block [&>div]:rounded-none"><BiaHoChieu chuDay={chuDay} chuTay={chuTay} /></div>
          <section aria-labelledby="tieu-de-dang-nhap" className="flex min-w-0 flex-col justify-center p-5 sm:p-10 md:min-h-[34rem]">
            {buoc === 'dang-mo' && (
              <div>
                <h1 ref={tieuDe} id="tieu-de-dang-nhap" tabIndex={-1} className={kieuTieuDe}>Đăng nhập</h1>
                <p role="status" className="mt-4 flex items-center gap-2 text-base text-slate-700"><LoaderCircle aria-hidden="true" size={20} className="motion-safe:animate-spin" /> Đang kiểm tra phiên đăng nhập…</p>
              </div>
            )}

            {buoc === 'dang-nhap' && (
              <form onSubmit={dangNhap} noValidate>
                <h1 ref={tieuDe} id="tieu-de-dang-nhap" tabIndex={-1} className={kieuTieuDe}>Đăng nhập</h1>
                <p className={`mt-1 text-lg text-slate-700 ${chuTay}`}>Xem điểm và hoạt động của bạn</p>
                {maQr && <p className="mt-4 rounded-xl bg-[#e8eefc] px-4 py-3 text-base leading-6 text-[#1f3a8a]"><strong>Bạn vừa quét QR điểm danh.</strong> Đăng nhập xong sẽ có nút Điểm danh. Nếu mã đã đổi, bạn quét lại QR trên màn hình nhé.</p>}
                {baoXong}
                <label htmlFor="ten-dang-nhap" className="mt-5 block text-base font-semibold text-[#1f45b5]">Mã sinh viên</label>
                <input id="ten-dang-nhap" inputMode="numeric" value={ten} onChange={e => doiO(setTen)(e.target.value)} maxLength={254} autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false}
                  enterKeyHint="next" aria-invalid={oLoi} aria-describedby={moTaLoi} className={`mt-1.5 ${oNhap}`} />
                <OMatKhau id="mat-khau" nhan="Mật khẩu" giaTri={matKhau} doi={doiO(setMatKhau)} {...anHien} loi={oLoi} moTa={moTaLoi} goiY="Lần đầu đăng nhập? Nhập lại mã sinh viên vào ô này." />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4">
                  <label className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-base text-slate-800">
                    <input type="checkbox" checked={nho} onChange={e => setNho(e.target.checked)} aria-describedby="goi-y-nho" className="size-5 shrink-0 accent-[#1f45b5]" /> Duy trì đăng nhập 30 ngày
                  </label>
                  <button type="button" disabled={dangGui} onClick={() => sang('quen')} className={nutChu}>Quên mật khẩu?</button>
                </div>
                <p id="goi-y-nho" hidden={!nho} className="text-base leading-6 text-slate-700">Chỉ chọn khi dùng điện thoại hoặc máy tính của bạn.</p>
                {loi && <BaoLoi id="loi-dang-nhap">{loi}</BaoLoi>}
                <button type="submit" disabled={dangGui || conCho > 0} className={`mt-4 ${nutChinh}`}><LogIn aria-hidden="true" size={22} /> {conCho ? `Thử lại sau ${conCho} giây` : dangGui ? 'Đang đăng nhập…' : 'Đăng nhập'}</button>
              </form>
            )}

            {buoc === 'quen' && (
              <div>
                <h1 ref={tieuDe} id="tieu-de-dang-nhap" tabIndex={-1} className={kieuTieuDe}>Quên mật khẩu?</h1>
                {daGuiQuen ? (
                  <p role="status" className="mt-4 rounded-xl bg-[#dff3e4] px-4 py-3 text-base leading-7 text-[#13703a]"><strong>Đã nhận yêu cầu.</strong> Nếu tài khoản đã có email, link đặt mật khẩu mới sẽ tới trong vài phút. Xem cả mục Spam hoặc Quảng cáo. Link dùng được trong 30 phút.</p>
                ) : (
                  <form onSubmit={quenMatKhau} noValidate>
                    <p className="mt-2 text-base leading-7 text-slate-700">Nhập mã sinh viên hoặc email. Link đặt mật khẩu mới sẽ gửi về email bạn đã thêm trong khu thành viên.</p>
                    <label htmlFor="ten-quen" className="mt-5 block text-base font-semibold text-[#1f45b5]">Mã sinh viên hoặc email</label>
                    <input id="ten-quen" value={ten} onChange={e => doiO(setTen)(e.target.value)} maxLength={254} autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false}
                      aria-invalid={oLoi} aria-describedby={moTaLoi} className={`mt-1.5 ${oNhap}`} />
                    {loi && <BaoLoi id="loi-dang-nhap">{loi}</BaoLoi>}
                    <button type="submit" disabled={dangGui || conCho > 0} className={`mt-5 ${nutChinh}`}>{conCho ? `Thử lại sau ${conCho} giây` : dangGui ? 'Đang gửi…' : 'Gửi link đặt lại'}</button>
                  </form>
                )}
                <p className="mt-5 text-base leading-7 text-slate-700"><strong>Chưa thêm email?</strong> Liên hệ Ban Chấp hành, cho biết họ tên và mã sinh viên. Khi được báo đã đặt lại, nhập mã sinh viên vào cả hai ô đăng nhập rồi đặt mật khẩu mới ngay.</p>
                <p className="mt-3 rounded-xl bg-[#f4f7fd] px-4 py-3 text-base leading-6 text-[#17368f]">Không gửi mật khẩu cho bất kỳ ai, kể cả Ban Chấp hành.</p>
                <button type="button" onClick={() => { setDaGuiQuen(false); sang('dang-nhap'); }} className={`mt-6 ${nutChinh}`}><ArrowLeft aria-hidden="true" size={22} /> Về đăng nhập</button>
                <div className="mt-2 text-center"><a href={FANPAGE} target="_blank" rel="noopener noreferrer" className={nutChu}><MessageCircle aria-hidden="true" size={18} /> Mở fanpage của Đội</a></div>
              </div>
            )}

            {buoc === 'mat-khau-cu' && (
              <form onSubmit={doiMatKhau} noValidate>
                <h1 ref={tieuDe} id="tieu-de-dang-nhap" tabIndex={-1} className={kieuTieuDe}>Đổi mật khẩu</h1>
                <p className="mt-2 text-base leading-7 text-slate-700">Trước tiên, nhập mật khẩu bạn đang dùng.</p>
                <OMatKhau id="mat-khau-cu" nhan="Mật khẩu hiện tại" giaTri={matKhau} doi={doiO(setMatKhau)} {...anHien} loi={oLoi} moTa={moTaLoi} />
                {loi && <BaoLoi id="loi-dang-nhap">{loi}</BaoLoi>}
                <button type="submit" disabled={dangGui || conCho > 0} className={`mt-6 ${nutChinh}`}>{conCho ? `Thử lại sau ${conCho} giây` : dangGui ? 'Đang kiểm tra…' : 'Tiếp tục'}</button>
                <div className="mt-2 text-center"><button type="button" disabled={dangGui} onClick={() => sang('xong')} className={nutChu}><ArrowLeft aria-hidden="true" size={18} /> Quay lại</button></div>
              </form>
            )}

            {buoc === 'dat-moi' && (
              <form onSubmit={datMoi} noValidate>
                <h1 ref={tieuDe} id="tieu-de-dang-nhap" tabIndex={-1} className={kieuTieuDe}>Đặt mật khẩu mới</h1>
                <p className="mt-2 text-base leading-7 text-slate-700">{lanDau ? 'Đặt mật khẩu riêng để vào tài khoản. Từ lần sau, bạn dùng mật khẩu này.' : 'Các thiết bị khác đang đăng nhập sẽ phải đăng nhập lại.'}</p>
                {tenSau && <input type="text" value={tenSau} autoComplete="username" readOnly hidden />}
                <OMatKhau moi id="mat-khau-moi" nhan="Mật khẩu mới" giaTri={moi} doi={doiO(setMoi)} {...anHien} loi={!!loi} moTa={['dieu-kien', moTaLoi].filter(Boolean).join(' ')} goiY="Bạn có thể ghép vài từ dễ nhớ. Đừng dùng mật khẩu của tài khoản khác." />
                <OMatKhau moi id="nhap-lai" nhan="Nhập lại mật khẩu mới" giaTri={nhapLai} doi={doiO(setNhapLai)} {...anHien} loi={!!loi} moTa={moTaLoi} />
                <ul id="dieu-kien" aria-label="Điều kiện mật khẩu" className="mt-4 space-y-1.5">
                  {dieuKien.map(d => (
                    <li key={d.chu} className={`flex items-center gap-2 text-base leading-6 ${d.dat ? 'font-semibold text-[#13703a]' : 'text-slate-700'}`}>
                      {d.dat ? <CircleCheck aria-hidden="true" size={20} className="shrink-0" /> : <Circle aria-hidden="true" size={20} className="shrink-0" />}
                      {d.chu}<span className="sr-only">{d.dat ? ' (đạt)' : ' (chưa đạt)'}</span>
                    </li>
                  ))}
                </ul>
                {loi && <BaoLoi id="loi-dang-nhap">{loi}</BaoLoi>}
                <button type="submit" disabled={dangGui} className={`mt-5 ${nutChinh}`}>{dangGui ? 'Đang lưu…' : tenSau ? 'Lưu và vào tài khoản' : 'Lưu mật khẩu'}</button>
                <div className="mt-2 text-center"><button type="button" disabled={dangGui} onClick={() => { link.current = ''; sang(nguoi && tenSau ? 'xong' : 'dang-nhap'); }} className={nutChu}><ArrowLeft aria-hidden="true" size={18} /> {nguoi && tenSau ? 'Quay lại' : 'Về đăng nhập'}</button></div>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
