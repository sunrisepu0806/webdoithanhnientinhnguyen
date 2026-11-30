'use client';

import { useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { Download, FileSpreadsheet, Search } from 'lucide-react';
import { getDeptLinksList } from '@/data/groupLinks';

type BanGhi = { date: string; shift: string; name: string; type: string; units: number; points: number };
type ThanhVien = {
  studentId: string; fullName: string; major?: string; group?: string; department?: string; createdAt?: unknown;
  groupSessions?: number; departmentSessions?: number; totalSessions?: number; totalPoints?: number;
};

const MAU_DAU = ['#1f45b5', '#2f5fd0', '#17368f', '#3a5fc8', '#1f45b5', '#2a4fa8'];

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

// Con dấu tròn cho mỗi lượt tham gia
function ConDau({ bg, i, chuDay }: { bg: BanGhi; i: number; chuDay: string }) {
  const mau = MAU_DAU[i % MAU_DAU.length];
  const xoay = [-12, 8, -4, 14, -9, 5][i % 6];
  return (
    <motion.li initial={{ opacity: 0, scale: 1.8, rotate: xoay - 20 }} animate={{ opacity: 1, scale: 1, rotate: xoay }}
      transition={{ type: 'spring', stiffness: 320, damping: 16, delay: 0.35 + i * 0.12 }}
      className="relative grid aspect-square place-items-center rounded-full p-2 text-center" style={{ color: mau }}>
      <span aria-hidden="true" className="absolute inset-0 rounded-full border-[3px] [filter:url(#net-tay)]" style={{ borderColor: mau }} />
      <span aria-hidden="true" className="absolute inset-[7%] rounded-full border border-dashed opacity-70" style={{ borderColor: mau }} />
      <span className="relative px-1">
        <span className="block text-[10px] font-bold tracking-wider uppercase opacity-80">{bg.type}</span>
        <span className={`line-clamp-3 block text-sm leading-tight font-extrabold ${chuDay}`}>{bg.name}</span>
        <span className="mt-0.5 block text-[11px] font-semibold">{bg.date ? bg.date.split('-').reverse().join('.') : 'Chưa ghi ngày'}</span>
        <span className={`block text-lg leading-none font-extrabold ${chuDay}`}>+{bg.points}</span>
      </span>
    </motion.li>
  );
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
  const buoi = tv ? tv.totalSessions ?? ((tv.groupSessions ?? 0) + (tv.departmentSessions ?? 0)) : 0;
  const mang = tv ? getDeptLinksList(tv.department) : [];

  return (
    <div>
      <form onSubmit={traCuu} role="search" aria-label="Tra cứu hộ chiếu tình nguyện theo mã số sinh viên" className="relative mx-auto flex max-w-xl items-center gap-2 rounded-full bg-white/90 p-2 pl-5">
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
        <Search aria-hidden="true" size={20} className="shrink-0 text-[#1f45b5]" />
        <input value={mssv} onChange={e => setMssv(e.target.value)} required autoComplete="off" spellCheck={false} aria-label="Mã số sinh viên"
          placeholder="Nhập mã số sinh viên của bạn" className={`min-w-0 flex-1 bg-transparent py-2 text-lg text-[#1f45b5] outline-none placeholder:text-[#1f45b5]/45 ${chuTay}`} />
        <button type="submit" disabled={dangTim} className={`relative shrink-0 rounded-full bg-[#1f45b5] px-6 py-2.5 text-lg font-bold text-white transition hover:bg-[#17368f] disabled:opacity-60 ${chuDay}`}>
          {dangTim ? 'Đang mở…' : 'Mở hộ chiếu'}
        </button>
      </form>

      <AnimatePresence mode="wait">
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
            <div className="relative order-1 mx-auto flex aspect-[3/4] w-full max-w-[14rem] flex-col items-center justify-center gap-4 rounded-[1.4rem] sm:order-2 bg-[#1f45b5] p-8 text-center text-white shadow-[8px_10px_0_#dbe4f8]">
              <span aria-hidden="true" className="absolute inset-3 rounded-[1rem] border-2 border-sky-300/40" />
              <p className={`text-lg tracking-[0.3em] text-sky-200 uppercase ${chuDay}`}>Hộ chiếu</p>
              <img src="/logo.png" alt="" className="size-24 rounded-full ring-4 ring-sky-300/50" />
              <p className={`text-3xl leading-[1.15] font-extrabold uppercase ${chuDay}`}>Tình nguyện</p>
              <p className={`text-base text-sky-200 ${chuTay}`}>
                {ketQua?.loi ? 'Chưa mở được hộ chiếu, thử lại sau nhé.' : ketQua ? `Không tìm thấy mã ${ketQua.ma}, bạn kiểm tra lại nhé.` : 'Mỗi hoạt động là một con dấu'}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div key={tv.studentId} initial={{ opacity: 0, rotateX: 12, y: 30 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }} className="relative mt-10 grid rounded-[1.6rem] bg-[#1f45b5] p-2 shadow-[10px_12px_0_#dbe4f8] lg:grid-cols-2">
            {/* Trang thông tin */}
            <section aria-label="Trang thông tin" className="relative rounded-t-[1.2rem] bg-[#f8fbff] p-6 sm:p-8 lg:rounded-l-[1.2rem] lg:rounded-tr-none"
              style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 27px, #e0ecfb 27px 28px)' }}>
              <p className={`text-sm font-bold tracking-[0.25em] text-[#1f45b5]/75 uppercase ${chuDay}`}>Hộ chiếu tình nguyện · Đội Thanh Niên Tình Nguyện QNU</p>
              <div className="mt-5 flex gap-5">
                <div className="grid size-28 shrink-0 place-items-center rounded-xl border-[3px] border-[#1f45b5] bg-white text-5xl font-extrabold text-[#1f45b5]" style={{ fontFamily: 'inherit' }}>
                  <span className={chuDay}>{tv.fullName.trim().split(/\s+/).pop()?.charAt(0).toUpperCase()}</span>
                </div>
                <dl className="min-w-0 space-y-1.5 text-sm">
                  <div><dt className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">Họ và tên</dt><dd className={`text-2xl leading-tight font-extrabold text-[#1f45b5] ${chuDay}`}>{tv.fullName}</dd></div>
                  <div><dt className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">Ngành</dt><dd className="font-semibold text-slate-700">{tv.major || 'Chưa cập nhật'}</dd></div>
                </dl>
              </div>
              <dl className="mt-5 grid grid-cols-3 gap-3 text-sm">
                {[['Số hộ chiếu', tv.studentId], ['Tổ', tv.group ? 'Tổ ' + tv.group : '—'], ['Cấp ngày', ngayThamGia(tv.createdAt)]].map(([n, g]) => (
                  <div key={n}><dt className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">{n}</dt><dd className="font-bold text-[#1f45b5] tabular-nums">{g}</dd></div>
                ))}
              </dl>
              <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">Mảng chuyên môn</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {mang.length ? mang.map(m => <span key={m.name} className="rounded-full border-2 border-[#1f45b5]/20 px-2.5 py-0.5 text-xs font-bold text-[#1f45b5]">{m.name}</span>)
                    : <span className="text-sm text-slate-500">{tv.department || 'Chưa cập nhật'}</span>}
                </div>
              </div>
              <div className="mt-6 flex items-end justify-between gap-4 border-t-2 border-dashed border-[#1f45b5]/20 pt-5">
                <div>
                  <p className={`text-5xl leading-none font-extrabold text-[#1f45b5] ${chuDay}`}>{tv.totalPoints ?? 0}<span className="ml-1 text-xl">điểm</span></p>
                  <p className={`mt-1 text-lg text-[#1f45b5]/75 ${chuTay}`}>{buoi} buổi · {tv.groupSessions ?? 0} hoạt động Đội · {tv.departmentSessions ?? 0} công việc mảng</p>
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

            {/* Trang con dấu */}
            <section aria-label="Các con dấu hoạt động" className="relative rounded-b-[1.2rem] bg-[#f8fbff] p-6 sm:p-8 lg:rounded-r-[1.2rem] lg:rounded-bl-none">
              <span aria-hidden="true" className="absolute top-4 bottom-4 left-0 hidden w-px bg-[#1f45b5]/20 lg:block" />
              <p className={`text-sm font-bold tracking-[0.25em] text-[#1f45b5]/75 uppercase ${chuDay}`}>Con dấu · {ketQua.ds.length} lượt</p>
              {ketQua.ds.length ? (
                <ol className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {ketQua.ds.map((bg, i) => <ConDau key={i} bg={bg} i={i} chuDay={chuDay} />)}
                </ol>
              ) : <p className={`mt-10 text-center text-xl text-[#1f45b5]/60 ${chuTay}`}>Chưa có con dấu nào — hẹn bạn ở hoạt động tới nhé!</p>}
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
