'use client';

import { useState } from 'react';
import { CircleAlert, CircleCheck, QrCode, X } from 'lucide-react';

// Thành viên vừa quét QR hoạt động: một lần bấm để điểm danh. Mã trên màn hình đổi mỗi 30 giây,
// nên nếu để lâu quá thì báo quét lại.
type KetQua = { daCo: boolean; hoatDong: string; buoi: string; ngay: string };
const ngayVN = (iso: string) => iso.split('-').reverse().join('/');

export default function DiemDanhQR({ ma, chuDay, bo, xongThi, hetPhien }: { ma: string; chuDay: string; bo: () => void; xongThi: () => void; hetPhien: () => void }) {
  const [dang, setDang] = useState(false);
  const [loi, setLoi] = useState('');
  const [kq, setKq] = useState<KetQua | null>(null);

  async function diemDanh() {
    setDang(true); setLoi('');
    try {
      const res = await fetch('/api/thanh-vien/diem-danh', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ma }) });
      const du = await res.json().catch(() => ({}));
      if (res.status === 401) return hetPhien();
      if (!res.ok || !du.ketQua) return setLoi(du.loi || 'Chưa điểm danh được. Bạn thử lại nhé.');
      setKq(du.ketQua);
      if (!du.ketQua.daCo) xongThi();
    } catch { setLoi('Không kết nối được. Bạn kiểm tra mạng rồi thử lại nhé.'); }
    finally { setDang(false); }
  }

  return (
    <section aria-labelledby="diem-danh-qr" className="mx-auto mb-5 max-w-6xl rounded-3xl border-2 border-[#1f45b5] bg-white p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <h2 id="diem-danh-qr" className={`flex items-center gap-2 text-2xl leading-tight font-extrabold text-[#1f45b5] ${chuDay}`}><QrCode aria-hidden="true" size={26} /> Điểm danh hoạt động</h2>
        <button type="button" onClick={bo} aria-label="Đóng" className="grid size-11 shrink-0 place-items-center rounded-full text-[#1f45b5] hover:bg-[#f4f7fd]"><X aria-hidden="true" size={22} /></button>
      </div>
      <div role="status" aria-live="polite">
        {kq && (
          <p className="mt-3 flex items-start gap-2 rounded-xl bg-[#dff3e4] px-4 py-3 text-lg leading-7 font-semibold text-[#13703a]">
            <CircleCheck aria-hidden="true" size={24} className="mt-0.5 shrink-0" />
            <span>{kq.daCo ? 'Bạn đã điểm danh ca này rồi, không cộng thêm.' : 'Đã điểm danh!'} <span className="block font-normal text-slate-800">{kq.hoatDong} · {kq.buoi} {ngayVN(kq.ngay)}</span></span>
          </p>
        )}
      </div>
      {loi && <p role="alert" className="mt-3 flex items-start gap-2 rounded-xl bg-[#fff4f2] px-4 py-3 text-base leading-6 font-semibold text-[#b42318]"><CircleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0" /> {loi}</p>}
      {!kq && <>
        <p className="mt-2 text-base leading-7 text-slate-700">Bạn vừa quét mã QR của buổi hoạt động. Bấm nút dưới để ghi tên mình vào buổi này.</p>
        <button type="button" onClick={diemDanh} disabled={dang}
          className={`mt-4 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#1f45b5] px-6 text-xl font-bold text-white transition-colors hover:bg-[#17368f] disabled:bg-[#4a63a8] sm:w-auto ${chuDay}`}>
          {dang ? 'Đang điểm danh…' : 'Điểm danh'}
        </button>
      </>}
    </section>
  );
}
