'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight, PlayCircle, Search } from 'lucide-react';
import type { BaiNhatKy } from './nhat-ky';
import { tabTheoPhim } from './phim-tab';

const boDau = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();

// Nhật ký dạng cuốn sổ: chọn năm bằng tab, mỗi bài là một dòng ngắn; sổ có chiều cao cố định,
// cuộn bên trong để cả mục luôn gọn trong một màn hình.
export default function NhatKy({ bai: nhatKy, chuDay, chuTay }: { bai: BaiNhatKy[]; chuDay: string; chuTay: string }) {
  const cacNam = useMemo(() => [...new Set(nhatKy.map(b => b.ngay.slice(-4)))].sort().reverse(), [nhatKy]);
  const chuongTrinh = useMemo(() => [...new Set(nhatKy.map(b => b.chuongTrinh))], [nhatKy]);
  const [nam, setNam] = useState(cacNam[0] ?? '');
  const [loc, setLoc] = useState('');
  const [tim, setTim] = useState('');

  const k = boDau(tim.trim());
  const ketQua = nhatKy.filter(b => (k ? true : b.ngay.endsWith(nam)) && (!loc || b.chuongTrinh === loc) && (!k || boDau(b.tieuDe).includes(k)));

  return (
    <div className="mx-auto max-w-5xl 2xl:max-w-6xl">
      {/* Tab năm + bộ lọc gọn */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div role="tablist" aria-label="Chọn năm" className="flex gap-1.5">
          {cacNam.map((n, i) => {
            const dang = !k && n === nam;
            return (
              <button key={n} type="button" role="tab" aria-selected={dang} aria-controls="nk-noi-dung" tabIndex={n === nam ? 0 : -1} onClick={() => { setNam(n); setTim(''); }}
                onKeyDown={e => { const moi = tabTheoPhim(e, i, cacNam.length); if (moi !== null) { setNam(cacNam[moi]); setTim(''); } }}
                className={`rounded-t-xl px-4 pt-2 pb-1.5 text-lg font-extrabold transition ${chuDay} ${dang ? 'bg-[#1f45b5] text-white' : 'bg-[#dbe4f8] text-[#1f45b5] hover:bg-[#c9d6f5]'}`}>
                {n} <span className={`text-xs font-bold ${dang ? 'text-white' : 'text-[#1f45b5]'}`}>{nhatKy.filter(b => b.ngay.endsWith(n)).length}</span>
              </button>
            );
          })}
        </div>
        <div className="flex gap-2 sm:pb-1.5">
          <label className="sr-only" htmlFor="nk-loc">Lọc theo chương trình</label>
          <select id="nk-loc" value={loc} onChange={e => setLoc(e.target.value)}
            className="h-11 min-w-0 rounded-full bg-white px-3 text-sm font-semibold sm:h-9 text-[#1f45b5] ring-2 ring-[#1f45b5]/20 outline-none focus:ring-[#1f45b5]">
            <option value="">Mọi chương trình</option>
            {chuongTrinh.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <label className="relative min-w-0 flex-1 sm:w-52 sm:flex-none">
            <span className="sr-only">Tìm trong nhật ký</span>
            <Search aria-hidden="true" size={15} className="absolute top-1/2 left-3 -translate-y-1/2 text-[#1f45b5]/60" />
            <input type="search" value={tim} onChange={e => setTim(e.target.value)} placeholder="Tìm bài viết"
              className="h-11 w-full rounded-full bg-white pr-3 pl-8 text-base text-[#1f45b5] sm:h-9 sm:text-sm ring-2 ring-[#1f45b5]/20 outline-none focus:ring-[#1f45b5]" />
          </label>
        </div>
      </div>

      {/* Trang sổ */}
      <div id="nk-noi-dung" role="tabpanel" aria-label="Danh sách bài viết" className="relative rounded-2xl rounded-tl-none bg-white shadow-[0_16px_30px_-20px_rgba(15,23,42,0.3)]">
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 rounded-2xl rounded-tl-none border-[2.5px] border-[#1f45b5]" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-12 z-10 w-0.5 bg-[#9fd8ae] sm:left-16" />
        <p className={`flex items-center justify-between border-b-2 border-dashed border-[#1f45b5]/15 py-2.5 pr-5 pl-16 text-lg text-[#4a63a8] sm:pl-20 ${chuTay}`}>
          <span>{k ? `Kết quả cho “${tim.trim()}”` : `Năm ${nam}`}{loc ? ` · ${loc}` : ''}</span>
          <span>{ketQua.length} bài</span>
        </p>
        <ol className="max-h-[23rem] overflow-y-auto overscroll-contain [scrollbar-color:#c9d6f5_transparent] [scrollbar-width:thin]">
          {ketQua.map(b => (
            <li key={b.link} className="border-b border-[#e3eafa] last:border-b-0">
              <a href={b.link} target="_blank" rel="noopener noreferrer" className="group flex min-h-14 items-center gap-3 py-2 pr-4 pl-3 transition hover:bg-[#f4f7fd] sm:gap-4 sm:pr-5">
                <span className={`w-12 shrink-0 text-center text-lg leading-none text-[#16883f] sm:w-14 ${chuTay}`}>{b.ngay.slice(0, 5)}</span>
                <span className={`line-clamp-2 min-w-0 flex-1 pl-3 text-base leading-snug font-bold text-[#1f45b5] sm:truncate sm:text-lg ${chuDay}`} title={b.tieuDe}>{b.tieuDe}</span>
                <span className="hidden shrink-0 rounded-full bg-[#dbe4f8] px-2.5 py-0.5 text-xs font-bold text-[#1f45b5] md:inline">{b.chuongTrinh}</span>
                {b.video
                  ? <PlayCircle aria-label="Video" size={18} className="shrink-0 text-[#1f45b5]/60 group-hover:text-[#16883f]" />
                  : <ArrowUpRight aria-label="Bài viết" size={18} className="shrink-0 text-[#1f45b5]/60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#16883f]" />}
              </a>
            </li>
          ))}
          {!ketQua.length && <li className={`py-10 text-center text-xl text-[#4a63a8] ${chuTay}`}>Không tìm thấy bài phù hợp.</li>}
        </ol>
      </div>
      <p className={`mt-2 text-center text-base text-[#4a63a8] ${chuTay}`}>Bấm vào một dòng để đọc bài trên fanpage · cuộn trong sổ để xem thêm</p>
    </div>
  );
}
