'use client';

import { useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { CircleAlert, Download, FileSpreadsheet, Search } from 'lucide-react';
import { getDeptLinksList } from '@/data/groupLinks';
import SoHoChieu, { BiaHoChieu, type BanGhi } from './SoHoChieu';

type ThanhVien = {
  studentId: string; fullName: string; major?: string; group?: string; department?: string; createdAt?: unknown;
  groupSessions?: number; departmentSessions?: number; totalSessions?: number; totalPoints?: number;
};

function ngayThamGia(v: unknown) {
  if (v && typeof v === 'object' && 'seconds' in v && typeof v.seconds === 'number') return new Date(v.seconds * 1000).toLocaleDateString('vi-VN');
  if (typeof v === 'string') { const d = new Date(v); return isNaN(d.getTime()) ? v : d.toLocaleDateString('vi-VN'); }
  return 'Chưa cập nhật';
}

function taiQR(el: SVGSVGElement | null, ten: string) {
  if (!el) return;
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = img.width + 40; c.height = img.height + 40;
    const ctx = c.getContext('2d'); if (!ctx) return;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 20, 20);
    const a = document.createElement('a'); a.download = `QR-${ten}.png`; a.href = c.toDataURL('image/png'); a.click();
  };
  img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(new XMLSerializer().serializeToString(el))));
}

export default function HoChieu({ chuDay, chuTay }: { chuDay: string; chuTay: string }) {
  const [mssv, setMssv] = useState('');
  const [dangTim, setDangTim] = useState(false);
  const [ketQua, setKetQua] = useState<{ tv: ThanhVien | null; ds: BanGhi[]; loi: boolean; ma: string } | null>(null);
  const qr = useRef<SVGSVGElement | null>(null);

  async function traCuu(e: FormEvent) {
    e.preventDefault();
    const ma = mssv.trim();
    if (!ma || dangTim) return;
    setDangTim(true);
    try {
      const res = await fetch('/api/tra-cuu?mssv=' + encodeURIComponent(ma));
      if (!res.ok) throw new Error();
      const { member, records } = await res.json();
      setKetQua({ tv: member ?? null, ds: Array.isArray(records) ? [...records].reverse() : [], loi: false, ma });
    } catch {
      setKetQua({ tv: null, ds: [], loi: true, ma });
    } finally {
      setDangTim(false);
    }
  }

  const tv = ketQua?.tv;
  const thongBaoLoi = !ketQua || tv || dangTim ? '' : ketQua.loi ? 'Chưa mở được hộ chiếu, thử lại sau nhé.' : `Không tìm thấy mã ${ketQua.ma}, bạn kiểm tra lại nhé.`;
  const buoi = tv ? tv.totalSessions ?? ((tv.groupSessions ?? 0) + (tv.departmentSessions ?? 0)) : 0;
  const mang = tv ? getDeptLinksList(tv.department) : [];

  return (
    <div>
      <form onSubmit={traCuu} role="search" aria-label="Tra cứu hộ chiếu tình nguyện theo mã số sinh viên" className="relative mx-auto flex max-w-xl items-center gap-2 rounded-full bg-white/90 p-2 pl-5 has-[input:focus-visible]:ring-4 has-[input:focus-visible]:ring-[#4a6fd1]">
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
        <Search aria-hidden="true" size={20} className="shrink-0 text-[#1f45b5]" />
        <input value={mssv} onChange={e => setMssv(e.target.value)} required autoComplete="off" spellCheck={false} aria-label="Mã số sinh viên"
          aria-invalid={!!thongBaoLoi} aria-describedby={thongBaoLoi ? 'loi-ho-chieu' : undefined}
          placeholder="Mã số sinh viên" className={`min-w-0 flex-1 bg-transparent py-2 text-lg text-[#1f45b5] outline-none placeholder:text-[#4a63a8] ${chuTay}`} />
        <button type="submit" disabled={dangTim} className={`relative shrink-0 rounded-full bg-[#1f45b5] px-6 py-2.5 text-lg font-bold text-white transition hover:bg-[#17368f] disabled:opacity-60 ${chuDay}`}>
          {dangTim ? 'Đang mở…' : 'Mở hộ chiếu'}
        </button>
      </form>
      {thongBaoLoi && (
        <p id="loi-ho-chieu" role="alert" className="mx-auto mt-3 flex w-fit max-w-xl items-start gap-2 rounded-xl border-2 border-[#b42318]/40 bg-[#fff4f2] px-4 py-2 text-base font-semibold text-[#b42318]">
          <CircleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0" /> {thongBaoLoi}
        </p>
      )}

      <AnimatePresence mode="wait" initial={false}>
        {!ketQua || !tv ? (
          <motion.div key={ketQua ? 'khong-thay' : 'bia'} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, rotateY: -70 }}
            transition={{ duration: 0.4 }} className="mx-auto mt-8 grid max-w-3xl items-center gap-8 sm:grid-cols-[1fr_14rem]" style={{ transformOrigin: 'right center', perspective: 1200 }}>
            <ul className="order-2 space-y-3 sm:order-1">
              {[['1', 'Thông tin của bạn', 'Họ tên, tổ, ban và ngày vào Đội.'], ['2', 'Con dấu từng hoạt động', 'Mỗi buổi tham gia là một con dấu, kèm số buổi và điểm.'], ['3', 'Mã QR và file Excel', 'Lưu lại hoặc tải bảng hoạt động về máy.']].map(([so, ten, mo]) => (
                <li key={so} className="relative flex items-start gap-3 rounded-2xl bg-white p-4">
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#1f45b5]/25" />
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full bg-[#1f45b5] text-lg font-extrabold text-white ${chuDay}`}>{so}</span>
                  <span><span className={`block text-lg leading-tight font-extrabold text-[#1f45b5] ${chuDay}`}>{ten}</span><span className="block text-sm leading-5 text-slate-600">{mo}</span></span>
                </li>
              ))}
            </ul>
            <div className="order-1 mx-auto aspect-[3/4] w-full max-w-[14rem] rounded-3xl shadow-[0_18px_30px_-16px_rgba(15,23,42,0.4)] sm:order-2">
              <BiaHoChieu nho chuDay={chuDay} chuTay={chuTay} />
            </div>
          </motion.div>
        ) : (
          <motion.div key={tv.studentId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="-mx-4 mt-10 overflow-x-clip px-4 pb-4 xl:-mx-10 xl:px-10">
            <SoHoChieu ds={ketQua.ds} chuDay={chuDay} chuTay={chuTay} thongTin={
              <section aria-label="Trang thông tin">
                <p className={`text-sm font-bold text-[#4a63a8] ${chuDay}`}>Hộ chiếu tình nguyện · Đội Thanh Niên Tình Nguyện QNU</p>
                <div className="mt-5 flex gap-5">
                  <div className="grid size-28 shrink-0 place-items-center rounded-xl border-[3px] border-[#1f45b5] bg-white text-5xl font-extrabold text-[#1f45b5]" style={{ fontFamily: 'inherit' }}>
                    <span className={chuDay}>{tv.fullName.trim().split(/\s+/).pop()?.charAt(0).toUpperCase()}</span>
                  </div>
                  <dl className="min-w-0 space-y-1.5 text-sm">
                    <div><dt className="text-[11px] font-bold text-slate-600">Họ và tên</dt><dd className={`text-2xl leading-tight font-extrabold text-[#1f45b5] ${chuDay}`}>{tv.fullName}</dd></div>
                    <div><dt className="text-[11px] font-bold text-slate-600">Ngành</dt><dd className="font-semibold text-slate-700">{tv.major || 'Chưa cập nhật'}</dd></div>
                  </dl>
                </div>
                <dl className="mt-5 grid grid-cols-3 gap-3 text-sm">
                  {[['Số hộ chiếu', tv.studentId], ['Tổ', tv.group ? 'Tổ ' + tv.group : '—'], ['Cấp ngày', ngayThamGia(tv.createdAt)]].map(([n, g]) => (
                    <div key={n}><dt className="text-[11px] font-bold text-slate-600">{n}</dt><dd className="font-bold text-[#1f45b5] tabular-nums">{g}</dd></div>
                  ))}
                </dl>
                <div className="mt-4">
                  <p className="text-[11px] font-bold text-slate-600">Mảng chuyên môn</p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {mang.length ? mang.map(m => <span key={m.name} className="rounded-full border-2 border-[#1f45b5]/20 px-2.5 py-0.5 text-xs font-bold text-[#1f45b5]">{m.name}</span>)
                      : <span className="text-sm text-slate-500">{tv.department || 'Chưa cập nhật'}</span>}
                  </div>
                </div>
                <div className="mt-6 flex items-end justify-between gap-4 border-t-2 border-dashed border-[#1f45b5]/20 pt-5">
                  <div>
                    <p className={`text-5xl leading-none font-extrabold text-[#1f45b5] ${chuDay}`}>{tv.totalPoints ?? 0}<span className="ml-1 text-xl">điểm</span></p>
                    <p className={`mt-1 text-lg text-[#4a63a8] ${chuTay}`}>{buoi} buổi · {tv.groupSessions ?? 0} hoạt động Đội · {tv.departmentSessions ?? 0} công việc mảng</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-center gap-1.5">
                    <div className="rounded-lg bg-white p-1.5 ring-2 ring-[#1f45b5]/20"><QRCodeSVG ref={qr} value={tv.studentId} size={84} level="H" /></div>
                    <button type="button" onClick={() => taiQR(qr.current, tv.studentId)} className="inline-flex items-center gap-1 text-xs font-bold text-[#1f45b5] hover:underline"><Download aria-hidden="true" size={13} /> Tải QR</button>
                  </div>
                </div>
                <a href={`/api/tra-cuu?mssv=${encodeURIComponent(tv.studentId)}&format=xlsx`} download
                  className={`mt-5 inline-flex items-center gap-2 rounded-full border-2 border-[#1f45b5] px-4 py-2 text-base font-bold text-[#1f45b5] transition hover:bg-[#1f45b5] hover:text-white ${chuDay}`}>
                  <FileSpreadsheet aria-hidden="true" size={17} /> Xuất báo cáo Excel
                </a>
              </section>
            } />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
