'use client';

import { useState, type Ref } from 'react';
import { CircleAlert, DoorOpen, HeartHandshake, LogOut } from 'lucide-react';
import type { HoiOLai, Nguoi } from './TienIchThanhVien';

// Đợt lọc thành viên cuối kỳ: bạn cũ chọn tiếp tục ở Đội hay rời Đội. Chọn ở lại mới vào khu thành viên và thấy link nhóm.
// Chọn rời thì đến hạn tài khoản được cho rời Đội; trước hạn vẫn đổi ý được.
const gio = (ms: number) => new Date(ms).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });

export default function XacNhanOLai({ nguoi, hoi, chuDay, tieuDe, dangGui, taiLai, dangXuat }: {
  nguoi: Nguoi; hoi: HoiOLai; chuDay: string; tieuDe: Ref<HTMLHeadingElement>; dangGui: boolean; taiLai: () => void; dangXuat: () => void;
}) {
  const [dang, setDang] = useState(false);
  const [loi, setLoi] = useState('');
  const [hoiRoi, setHoiRoi] = useState(false);

  async function chon(c: 'o' | 'roi') {
    if (dang) return;
    setDang(true); setLoi('');
    try {
      const res = await fetch('/api/thanh-vien/o-lai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dot: hoi.dot.id, chon: c }) });
      const kq = await res.json().catch(() => ({})) as { loi?: string };
      if (res.status === 401 || res.status === 409) return taiLai(); // hết phiên hoặc đợt vừa đóng
      if (!res.ok) return setLoi(kq.loi || 'Chưa lưu được. Bạn thử lại nhé.');
      taiLai();
    } catch { setLoi('Không kết nối được. Bạn thử lại nhé.'); }
    finally { setDang(false); }
  }

  const nutChinh = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1f45b5] px-6 text-lg font-bold text-white hover:bg-[#17368f] disabled:bg-[#4a63a8] ${chuDay}`;
  const nutPhu = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-[#b42318] px-6 text-lg font-bold text-[#b42318] hover:bg-[#fff1ef] disabled:opacity-60';
  const nutChu = 'inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline disabled:opacity-60';
  const daRoi = hoi.chon === 'roi';

  return (
    <section aria-labelledby="tieu-de-o-lai" className="mx-auto max-w-xl rounded-3xl border-2 border-[#c9d6f5] bg-white p-6 sm:p-8">
      <HeartHandshake aria-hidden="true" size={40} className="text-[#1f45b5]" />
      <h1 ref={tieuDe} id="tieu-de-o-lai" tabIndex={-1} className={`mt-3 text-2xl leading-tight font-extrabold text-[#1f45b5] outline-none sm:text-3xl ${chuDay}`}>
        {daRoi ? 'Bạn đã chọn rời Đội' : `Bạn có tiếp tục ở Đội ${hoi.dot.kyMoiTen}?`}
      </h1>

      {daRoi ? (
        <p className="mt-3 text-base leading-7 text-slate-700">Cảm ơn {nguoi.name || nguoi.mssv} đã đồng hành cùng Đội. Đến <strong>{gio(hoi.dot.hanLuc)}</strong>, tài khoản sẽ được cho rời Đội và không đăng nhập được nữa. Trước giờ đó bạn vẫn đổi ý được.</p>
      ) : (
        <>
          <p className="mt-3 text-base leading-7 text-slate-700">Chào {nguoi.name || nguoi.mssv}! Đội đang hỏi các thành viên có tiếp tục tham gia kỳ tới không.</p>
          <ul className="mt-3 grid gap-1.5 text-base leading-7 text-slate-700">
            <li>• Chọn <strong>Tiếp tục ở Đội</strong> để vào khu thành viên và các nhóm của Đội. Kỳ tới bạn đóng quỹ thành viên như thường lệ.</li>
            <li>• Hạn trả lời: <strong>{gio(hoi.dot.hanLuc)}</strong>. Hết hạn mà chưa chọn, tài khoản sẽ được cho rời Đội.</li>
          </ul>
        </>
      )}

      {loi && <p role="alert" className="mt-4 flex items-start gap-2 text-base leading-6 font-semibold text-[#b42318]"><CircleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0" /> {loi}</p>}

      {hoiRoi ? (
        <div role="alertdialog" aria-labelledby="hoi-roi" className="mt-5 rounded-2xl bg-[#fff1ef] p-4">
          <p id="hoi-roi" className="text-base leading-7 text-[#7a1d14]">Bạn chắc chắn rời Đội? Bạn sẽ không vào được khu thành viên và nhóm của Đội sau {gio(hoi.dot.hanLuc)}.</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button type="button" disabled={dang} onClick={() => void chon('roi')} className={nutPhu}>{dang ? 'Đang lưu…' : 'Rời Đội'}</button>
            <button type="button" disabled={dang} onClick={() => setHoiRoi(false)} className={nutChu}>Thôi</button>
          </div>
        </div>
      ) : (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" disabled={dang} onClick={() => void chon('o')} className={nutChinh}>{dang ? 'Đang lưu…' : daRoi ? 'Đổi ý: tiếp tục ở Đội' : 'Tiếp tục ở Đội'}</button>
          {!daRoi && <button type="button" disabled={dang} onClick={() => setHoiRoi(true)} className={nutChu}><DoorOpen aria-hidden="true" size={18} /> Tôi muốn rời Đội</button>}
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t-2 border-[#dbe4f8] pt-4">
        <button type="button" disabled={dangGui} onClick={dangXuat} className={nutChu}><LogOut aria-hidden="true" size={18} /> Đăng xuất</button>
      </div>
    </section>
  );
}
