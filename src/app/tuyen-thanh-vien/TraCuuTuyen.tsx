'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CircleAlert, LogIn, PartyPopper, Search } from 'lucide-react';

type KetQua = { ten: string; mssv: string; dot: string; kyVaoDoi: string; ketQua: 'dat' | 'khong' | 'cho'; hanXacNhan: number; conHan: boolean; daXacNhan: boolean };
type Dot = { ten: string; congBoLuc: number; hanXacNhan: number; daCongBo: boolean } | null;

const oNhap = 'h-14 w-full rounded-xl border-2 border-[#4a63a8] bg-white px-4 text-lg text-slate-800 outline-none focus:border-[#1f45b5] focus:ring-4 focus:ring-[#4a6fd1]/50 aria-invalid:border-[#b42318]';
const gio = (ms: number) => new Date(ms).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });

async function goi(viec: string, duLieu: Record<string, unknown> = {}) {
  const res = await fetch('/api/thanh-vien/' + viec, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(duLieu) });
  const kq = await res.json().catch(() => ({}));
  if (!res.ok) throw Error(typeof kq.loi === 'string' ? kq.loi : 'Chưa xử lý được. Bạn thử lại nhé.');
  return kq;
}

export default function TraCuuTuyen({ chuDay }: { chuDay: string }) {
  const [dot, setDot] = useState<Dot | undefined>(undefined);
  const [mssv, setMssv] = useState('');
  const [ma, setMa] = useState('');
  const [ketQua, setKetQua] = useState<KetQua | null>(null);
  const [loi, setLoi] = useState('');
  const [dangGui, setDangGui] = useState(false);
  const tieuDe = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Link trong mail mang MSSV và mã sau dấu #, không gửi lên máy chủ khi mở trang
    const p = new URLSearchParams(location.hash.slice(1));
    if (p.has('mssv') || p.has('ma')) history.replaceState(null, '', location.pathname);
    const dien = () => { if (p.get('mssv')) setMssv(p.get('mssv')!); if (p.get('ma')) setMa(p.get('ma')!); };
    goi('tuyen').then(kq => { dien(); setDot(kq.dot ?? null); }, () => { dien(); setDot(null); });
  }, []);

  useEffect(() => { if (ketQua) tieuDe.current?.focus(); }, [ketQua]);

  async function lam(viec: 'tra-cuu-tuyen' | 'xac-nhan-tuyen') {
    setDangGui(true); setLoi('');
    try { setKetQua((await goi(viec, { mssv, ma })).ketQua); }
    catch (e) { setLoi((e as Error).message); }
    finally { setDangGui(false); }
  }

  const nutChinh = `inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#1f45b5] px-6 text-xl font-bold text-white transition-colors hover:bg-[#17368f] disabled:bg-[#4a63a8] ${chuDay}`;
  const kieuTieuDe = `text-3xl leading-tight font-extrabold text-[#1f45b5] outline-none sm:text-4xl ${chuDay}`;

  return (
    <div className="mx-auto max-w-lg rounded-3xl border-[3px] border-[#1f45b5] bg-white p-5 sm:p-10">
      {!ketQua ? <form onSubmit={e => { e.preventDefault(); void lam('tra-cuu-tuyen'); }}>
        <h1 className={kieuTieuDe}>Tra cứu kết quả</h1>
        {dot && <p className="mt-2 text-base leading-7 text-slate-700">{dot.ten}. {dot.daCongBo ? 'Kết quả đã được công bố.' : <>Kết quả công bố lúc <strong>{gio(dot.congBoLuc)}</strong>. Trước giờ đó bạn chưa xem được.</>}</p>}
        <label htmlFor="mssv" className="mt-5 block text-base font-semibold text-[#1f45b5]">Mã sinh viên</label>
        <input id="mssv" value={mssv} onChange={e => setMssv(e.target.value)} required autoComplete="off" inputMode="text" maxLength={24} className={`mt-1.5 ${oNhap}`} aria-invalid={!!loi} />
        <label htmlFor="ma" className="mt-5 block text-base font-semibold text-[#1f45b5]">Mã tra cứu</label>
        <input id="ma" value={ma} onChange={e => setMa(e.target.value.toUpperCase())} required autoComplete="off" autoCapitalize="characters" maxLength={12} className={`mt-1.5 font-mono tracking-widest ${oNhap}`} aria-invalid={!!loi} aria-describedby="goi-y-ma" />
        <p id="goi-y-ma" className="mt-2 text-base leading-6 text-slate-700">Mã gồm 8 kí tự, nằm trong mail Đội gửi bạn khi công bố kết quả.</p>
        {loi && <p role="alert" className="mt-4 flex items-start gap-2 rounded-xl bg-[#fff4f2] px-4 py-3 text-base leading-6 font-semibold text-[#b42318]"><CircleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0" /> {loi}</p>}
        <button type="submit" disabled={dangGui} className={`mt-5 ${nutChinh}`}><Search aria-hidden="true" size={22} /> {dangGui ? 'Đang tra cứu…' : 'Xem kết quả'}</button>
      </form> : <section aria-labelledby="tieu-de-kq">
        <h1 ref={tieuDe} id="tieu-de-kq" tabIndex={-1} className={kieuTieuDe}>
          {ketQua.ketQua === 'dat' ? 'Chúc mừng bạn!' : ketQua.ketQua === 'khong' ? 'Cảm ơn bạn' : 'Chưa có kết quả'}</h1>
        <p className="mt-2 text-lg text-slate-700"><strong>{ketQua.ten}</strong> · {ketQua.mssv}</p>
        {ketQua.ketQua === 'dat' && <>
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#dff3e4] px-4 py-3 text-base leading-7 text-[#13703a]"><PartyPopper aria-hidden="true" size={22} className="mt-1 shrink-0" />
            <span>Bạn đã trúng tuyển đợt “{ketQua.dot}”. Bạn vào Đội từ {ketQua.kyVaoDoi}.</span></p>
          {ketQua.daXacNhan ? <>
            <p role="status" className="mt-4 text-base leading-7 text-slate-700"><strong>Bạn đã xác nhận tham gia.</strong> Bạn đăng nhập khu thành viên bằng mã sinh viên; lần đầu mật khẩu tạm cũng là mã sinh viên, web sẽ yêu cầu bạn đặt mật khẩu mới. Trong khu thành viên, bạn xem quỹ thành viên mới (áo, dây) và gửi ảnh làm thẻ.</p>
            <Link href="/dang-nhap" className={`mt-5 ${nutChinh}`}><LogIn aria-hidden="true" size={22} /> Đăng nhập khu thành viên</Link>
          </> : ketQua.conHan ? <>
            <p className="mt-4 text-base leading-7 text-slate-700">Bạn bấm <strong>Xác nhận tham gia</strong> trước <strong>{gio(ketQua.hanXacNhan)}</strong>. Xác nhận xong, bạn có tài khoản khu thành viên ngay.</p>
            {loi && <p role="alert" className="mt-4 flex items-start gap-2 rounded-xl bg-[#fff4f2] px-4 py-3 text-base leading-6 font-semibold text-[#b42318]"><CircleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0" /> {loi}</p>}
            <button type="button" disabled={dangGui} onClick={() => void lam('xac-nhan-tuyen')} className={`mt-5 ${nutChinh}`}>{dangGui ? 'Đang xác nhận…' : 'Xác nhận tham gia'}</button>
          </> : <p className="mt-4 rounded-xl bg-[#fff4d6] px-4 py-3 text-base leading-7 text-[#5c3800]">Đã quá hạn xác nhận ({gio(ketQua.hanXacNhan)}). Bạn liên hệ Ban Chấp hành Đội qua fanpage nhé.</p>}
        </>}
        {ketQua.ketQua === 'khong' && <p className="mt-4 text-base leading-7 text-slate-700">Cảm ơn bạn đã ứng tuyển đợt “{ketQua.dot}”. Rất tiếc lần này bạn chưa trúng tuyển. Đội mong được gặp lại bạn ở các hoạt động mở và những đợt tuyển sau.</p>}
        {ketQua.ketQua === 'cho' && <p className="mt-4 text-base leading-7 text-slate-700">Đội chưa có kết quả của bạn. Bạn quay lại sau hoặc nhắn fanpage của Đội nhé.</p>}
        <button type="button" onClick={() => { setKetQua(null); setLoi(''); }} className="mt-4 inline-flex min-h-11 items-center text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline">Tra cứu mã khác</button>
      </section>}
    </div>
  );
}
