'use client';

import { useState, type FormEvent, type Ref } from 'react';
import { CircleAlert, LogOut, MailCheck, RefreshCw } from 'lucide-react';
import type { Nguoi } from './TienIchThanhVien';

// Thành viên mới (tạo từ Tuyển thành viên) phải bấm link xác nhận email rồi mới dùng khu thành viên.
// Email lấy từ danh sách trúng tuyển; sai thì bạn ghi email khác để nhận link.
const oNhap = 'h-13 w-full rounded-xl border-2 border-[#4a63a8] bg-white px-4 text-lg text-slate-800 outline-none focus:border-[#1f45b5] focus:ring-4 focus:ring-[#4a6fd1]/50 aria-invalid:border-[#b42318]';

export default function XacNhanEmail({ nguoi, chuDay, tieuDe, dangGui, taiLai, dangXuat }: {
  nguoi: Nguoi; chuDay: string; tieuDe: Ref<HTMLHeadingElement>; dangGui: boolean; taiLai: () => void; dangXuat: () => void;
}) {
  const [daGui, setDaGui] = useState(nguoi.pendingEmail ?? '');
  const [doiEmail, setDoiEmail] = useState(!nguoi.email && !nguoi.pendingEmail);
  const [email, setEmail] = useState('');
  const [dang, setDang] = useState(false);
  const [loi, setLoi] = useState('');

  async function gui(e?: FormEvent) {
    e?.preventDefault();
    if (dang) return;
    if (doiEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setLoi('Email chưa đúng. Ví dụ: ten@gmail.com'); return document.getElementById('email-xac-nhan')?.focus(); }
    setDang(true); setLoi('');
    try {
      const res = await fetch('/api/thanh-vien/xac-minh-email', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: doiEmail ? email.trim() : '' }) });
      const kq = await res.json().catch(() => ({})) as { loi?: string; daGui?: string };
      if (res.status === 401 || res.status === 409) return taiLai(); // hết phiên, hoặc email đã được xác nhận ở máy khác
      if (!res.ok || !kq.daGui) return setLoi(kq.loi || 'Chưa gửi được. Bạn thử lại nhé.');
      setDaGui(kq.daGui); setDoiEmail(false); setEmail('');
    } catch { setLoi('Không kết nối được. Bạn thử lại nhé.'); }
    finally { setDang(false); }
  }

  const nutChinh = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1f45b5] px-6 text-lg font-bold text-white hover:bg-[#17368f] disabled:bg-[#4a63a8] ${chuDay}`;
  const nutChu = 'inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline disabled:opacity-60';

  return (
    <section aria-labelledby="tieu-de-xac-nhan-email" className="mx-auto max-w-xl rounded-3xl border-2 border-[#c9d6f5] bg-white p-6 sm:p-8">
      <MailCheck aria-hidden="true" size={40} className="text-[#1f45b5]" />
      <h1 ref={tieuDe} id="tieu-de-xac-nhan-email" tabIndex={-1} className={`mt-3 text-2xl leading-tight font-extrabold text-[#1f45b5] outline-none sm:text-3xl ${chuDay}`}>Xác nhận email của bạn</h1>
      <p className="mt-3 text-base leading-7 text-slate-700">Chào {nguoi.name || nguoi.mssv}! Còn một bước nữa: bấm link xác nhận gửi về email của bạn. Xác nhận xong bạn mới vào được khu thành viên, và khi quên mật khẩu, link đặt lại sẽ gửi về email này.</p>

      {daGui ? (
        <p role="status" className="mt-4 rounded-xl bg-[#e8eefc] px-4 py-3 text-base leading-6 text-[#1f3a8a]">Đã gửi link tới <strong className="break-all">{daGui}</strong>. Mở email và bấm link trong 30 phút. Không thấy thì xem cả mục Spam hoặc Quảng cáo.</p>
      ) : !doiEmail && (
        <p className="mt-4 text-base leading-7 text-slate-700">Email của bạn: <strong className="break-all text-slate-800">{nguoi.email}</strong></p>
      )}

      {doiEmail ? (
        <form onSubmit={gui} noValidate className="mt-4 grid gap-3">
          <label className="text-base font-semibold text-[#1f45b5]">Email để nhận link
            <input id="email-xac-nhan" type="email" inputMode="email" autoComplete="email" value={email} maxLength={254} aria-invalid={!!loi}
              onChange={e => { setEmail(e.target.value); setLoi(''); }} className={`mt-1.5 ${oNhap}`} />
          </label>
          {loi && <p role="alert" className="flex items-start gap-2 text-base leading-6 font-semibold text-[#b42318]"><CircleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0" /> {loi}</p>}
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={dang} className={nutChinh}>{dang ? 'Đang gửi…' : 'Gửi link xác nhận'}</button>
            {(nguoi.email || daGui) && <button type="button" disabled={dang} onClick={() => { setDoiEmail(false); setLoi(''); }} className={nutChu}>Thôi</button>}
          </div>
        </form>
      ) : (
        <div className="mt-4 grid gap-2">
          {loi && <p role="alert" className="flex items-start gap-2 text-base leading-6 font-semibold text-[#b42318]"><CircleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0" /> {loi}</p>}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button type="button" disabled={dang} onClick={() => void gui()} className={nutChinh}>{dang ? 'Đang gửi…' : daGui ? 'Gửi lại link' : 'Gửi link xác nhận'}</button>
            <button type="button" disabled={dang} onClick={() => { setDoiEmail(true); setLoi(''); }} className={nutChu}>Email sai? Dùng email khác</button>
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t-2 border-[#dbe4f8] pt-4">
        <button type="button" disabled={dangGui} onClick={taiLai} className={nutChu}><RefreshCw aria-hidden="true" size={18} /> Tôi đã bấm link</button>
        <button type="button" disabled={dangGui} onClick={dangXuat} className={nutChu}><LogOut aria-hidden="true" size={18} /> Đăng xuất</button>
      </div>
    </section>
  );
}
