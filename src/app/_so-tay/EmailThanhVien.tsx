'use client';

import { useState, type FormEvent } from 'react';
import { CircleAlert, Eye, EyeOff, Mail } from 'lucide-react';
import type { Nguoi } from './TienIchThanhVien';

// Thành viên tự thêm hoặc đổi email. Máy chủ gửi link xác nhận về email mới; bấm link rồi email mới
// được dùng để lấy lại mật khẩu. Cần mật khẩu hiện tại, để người mượn máy không đổi được email.
const oNhap = 'h-13 w-full rounded-xl border-2 border-[#4a63a8] bg-white px-4 text-lg text-slate-800 outline-none focus:border-[#1f45b5] focus:ring-4 focus:ring-[#4a6fd1]/50 aria-invalid:border-[#b42318]';

export default function EmailThanhVien({ nguoi, kieu, nutPhu, hetPhien }: { nguoi: Nguoi; kieu: string; nutPhu: string; hetPhien: () => void }) {
  const [mo, setMo] = useState(false);
  const [email, setEmail] = useState('');
  const [matKhau, setMatKhau] = useState('');
  const [hien, setHien] = useState(false);
  const [dang, setDang] = useState(false);
  const [loi, setLoi] = useState('');
  const [daGui, setDaGui] = useState(nguoi.pendingEmail ?? '');

  async function gui(e: FormEvent) {
    e.preventDefault();
    if (dang) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setLoi('Email chưa đúng. Ví dụ: ten@gmail.com'); return document.getElementById('email-moi')?.focus(); }
    if (!matKhau) { setLoi('Bạn nhập mật khẩu hiện tại nhé.'); return document.getElementById('email-mat-khau')?.focus(); }
    setDang(true); setLoi('');
    try {
      const res = await fetch('/api/thanh-vien/email', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email.trim(), matKhau }) });
      const kq = await res.json().catch(() => ({})) as { loi?: string; daGui?: string };
      if (res.status === 401) return hetPhien();
      if (!res.ok || !kq.daGui) { setMatKhau(''); return setLoi(kq.loi || 'Chưa gửi được. Bạn thử lại nhé.'); }
      setDaGui(kq.daGui); setMo(false); setEmail(''); setMatKhau('');
    } catch { setLoi('Không kết nối được. Bạn thử lại nhé.'); }
    finally { setDang(false); }
  }

  return (
    <section aria-labelledby="tieu-de-email" className="mt-6">
      <h3 id="tieu-de-email" className={kieu}>Email lấy lại mật khẩu</h3>
      <p className="mt-2 text-base leading-7 text-slate-700">
        {nguoi.email ? <>Khi quên mật khẩu, link đặt lại được gửi về <strong className="break-all">{nguoi.email}</strong>.</>
          : 'Bạn chưa có email. Thêm email để tự lấy lại mật khẩu khi quên, không cần nhờ Ban Chấp hành.'}
      </p>
      {daGui && <p role="status" className="mt-3 rounded-xl bg-[#e8eefc] px-4 py-3 text-base leading-6 text-[#1f3a8a]">Đã gửi link xác nhận tới <strong className="break-all">{daGui}</strong>. Mở email và bấm link trong 30 phút. Không thấy thì xem cả mục Spam hoặc Quảng cáo.</p>}
      {!mo ? (
        <button type="button" onClick={() => { setMo(true); setLoi(''); }} className={`mt-3 ${nutPhu}`}><Mail aria-hidden="true" size={20} /> {nguoi.email ? 'Đổi email' : 'Thêm email'}</button>
      ) : (
        <form onSubmit={gui} noValidate className="mt-3 grid gap-3 rounded-2xl bg-[#f4f7fd] p-4">
          <label className="text-base font-semibold text-[#1f45b5]">Email của bạn
            <input id="email-moi" type="email" inputMode="email" autoComplete="email" value={email} onChange={e => { setEmail(e.target.value); setLoi(''); }} maxLength={254}
              aria-invalid={!!loi} className={`mt-1.5 ${oNhap}`} />
          </label>
          <label className="text-base font-semibold text-[#1f45b5]">Mật khẩu hiện tại
            <span className="relative mt-1.5 block">
              <input id="email-mat-khau" type={hien ? 'text' : 'password'} autoComplete="current-password" value={matKhau} onChange={e => { setMatKhau(e.target.value); setLoi(''); }} maxLength={128}
                aria-invalid={!!loi} className={`pr-14 ${oNhap}`} />
              <button type="button" onClick={() => setHien(!hien)} aria-label={`${hien ? 'Ẩn' : 'Hiện'} mật khẩu`} className="absolute inset-y-0.5 right-0.5 grid w-12 place-items-center rounded-xl text-[#1f45b5] hover:bg-white">
                {hien ? <EyeOff aria-hidden="true" size={22} /> : <Eye aria-hidden="true" size={22} />}
              </button>
            </span>
          </label>
          {loi && <p role="alert" className="flex items-start gap-2 text-base leading-6 font-semibold text-[#b42318]"><CircleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0" /> {loi}</p>}
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={dang} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1f45b5] px-6 text-lg font-bold text-white hover:bg-[#17368f] disabled:bg-[#4a63a8]">{dang ? 'Đang gửi…' : 'Gửi link xác nhận'}</button>
            <button type="button" disabled={dang} onClick={() => { setMo(false); setLoi(''); setMatKhau(''); }} className="min-h-12 px-3 text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline">Thôi</button>
          </div>
        </form>
      )}
    </section>
  );
}
