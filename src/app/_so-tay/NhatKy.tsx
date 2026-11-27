'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, PlayCircle, Search } from 'lucide-react';
import { nhatKy } from './nhat-ky';

const MAU: Record<string, string> = {
  'Mùa hè xanh': 'bg-[#dbe4f8] text-[#1f45b5]',
  'Trung thu cho em': 'bg-[#dbe4f8] text-[#4a63a8]',
  'Xuân sẻ chia': 'bg-[#dbe4f8] text-[#4a63a8]',
  'Cứu trợ & sẻ chia': 'bg-[#dbe4f8] text-[#1f45b5]',
  'Môi trường': 'bg-[#dbe4f8] text-[#1f45b5]',
  'Hỗ trợ cộng đồng': 'bg-[#dbe4f8] text-[#1f45b5]',
};

const boDau = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();

export default function NhatKy({ chuDay, chuTay }: { chuDay: string; chuTay: string }) {
  const chuongTrinh = useMemo(() => [...new Set(nhatKy.map(b => b.chuongTrinh))], []);
  const nam = useMemo(() => [...new Set(nhatKy.map(b => b.ngay.slice(-4)))], []);
  const [loc, setLoc] = useState('');
  const [namChon, setNamChon] = useState('');
  const [tim, setTim] = useState('');
  const [soHien, setSoHien] = useState(9);

  const ketQua = useMemo(() => {
    const k = boDau(tim.trim());
    return nhatKy.filter(b => (!loc || b.chuongTrinh === loc) && (!namChon || b.ngay.endsWith(namChon)) && (!k || boDau(b.tieuDe).includes(k)));
  }, [loc, namChon, tim]);
  const chip = (dang: boolean) => `rounded-full px-3.5 py-1.5 text-sm font-bold transition ${chuDay} ${dang ? 'bg-[#1f45b5] text-white' : 'bg-white/80 text-[#1f45b5] ring-2 ring-[#1f45b5]/15 hover:ring-[#1f45b5]/40'}`;

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => { setLoc(''); setSoHien(9); }} className={chip(!loc)}>Tất cả · {nhatKy.length}</button>
          {chuongTrinh.map(c => (
            <button key={c} type="button" onClick={() => { setLoc(c); setSoHien(9); }} className={chip(loc === c)}>{c}</button>
          ))}
        </div>
        <div className="flex gap-2">
          <label className="relative flex-1 lg:w-56 lg:flex-none">
            <span className="sr-only">Tìm trong nhật ký</span>
            <Search aria-hidden="true" size={16} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-[#1f45b5]/60" />
            <input type="search" value={tim} onChange={e => { setTim(e.target.value); setSoHien(9); }} placeholder="Tìm hoạt động…"
              className="h-10 w-full rounded-full bg-white/85 pr-3 pl-9 text-sm text-[#1f45b5] ring-2 ring-[#1f45b5]/15 outline-none focus:ring-[#1f45b5]/50" />
          </label>
          <label className="sr-only" htmlFor="loc-nam">Lọc theo năm</label>
          <select id="loc-nam" value={namChon} onChange={e => { setNamChon(e.target.value); setSoHien(9); }}
            className="h-10 rounded-full bg-white/85 px-3 text-sm font-semibold text-[#1f45b5] ring-2 ring-[#1f45b5]/15 outline-none">
            <option value="">Mọi năm</option>
            {nam.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
      </div>

      <p className={`mt-4 text-lg text-[#1f45b5]/75 ${chuTay}`}>{ketQua.length} bài phù hợp · mới nhất trước</p>

      <motion.ul layout className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false}>
          {ketQua.slice(0, soHien).map((b, i) => (
            <motion.li key={b.link} layout initial={{ opacity: 0, y: 24, rotate: i % 2 ? 1 : -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 160, damping: 20, delay: Math.min(i % 9, 8) * 0.04 }}>
              <a href={b.link} target="_blank" rel="noopener noreferrer" className="group relative flex h-full flex-col rounded-2xl bg-white/80 p-5 transition hover:-translate-y-1 hover:bg-white">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
                <span className="flex items-center justify-between gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${MAU[b.chuongTrinh] ?? 'bg-blue-100 text-blue-800'}`}>{b.chuongTrinh}</span>
                  <span className={`text-base text-[#1f45b5]/70 ${chuTay}`}>{b.ngay}</span>
                </span>
                <span className={`mt-3 flex-1 text-xl leading-snug font-bold text-[#1f45b5] ${chuDay}`}>{b.tieuDe}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1f45b5]/75 group-hover:text-[#1f45b5]">
                  {b.video ? <PlayCircle aria-hidden="true" size={16} /> : <FileText aria-hidden="true" size={16} />}
                  {b.video ? 'Xem video trên Facebook' : 'Đọc bài trên Facebook'} <ArrowUpRight aria-hidden="true" size={15} />
                </span>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {ketQua.length > soHien && (
        <div className="mt-8 text-center">
          <button type="button" onClick={() => setSoHien(s => s + 9)}
            className={`rounded-full bg-[#1f45b5] px-7 py-3 text-lg font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#17368f] ${chuDay}`}>
            Xem thêm {Math.min(9, ketQua.length - soHien)} bài
          </button>
        </div>
      )}
      {!ketQua.length && <p className={`mt-6 text-center text-xl text-[#1f45b5]/70 ${chuTay}`}>Không tìm thấy hoạt động phù hợp.</p>}
    </div>
  );
}
