'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnhPhongTo } from './ChuyenDong';
import { Doodle } from './NetVe';
import { cauChuyen } from './cau-chuyen';


// Cuốn truyện kể hành trình của Đội: mỗi trang một chương, lật bằng nút, vuốt hoặc phím mũi tên
export default function KeChuyen({ chuDay, chuTay }: { chuDay: string; chuTay: string }) {
  const [[trang, huong], setTrang] = useState<[number, number]>([0, 0]);
  const tong = cauChuyen.length;
  const den = (i: number) => setTrang([Math.max(0, Math.min(tong - 1, i)), i > trang ? 1 : -1]);
  const c = cauChuyen[trang];

  return (
    <div>
      {/* Dòng thời gian: các mốc nối bằng nét đứt, bấm để nhảy tới chương */}
      <ol className="relative mx-auto flex max-w-4xl items-start justify-between px-2" aria-label="Các chương trong câu chuyện của Đội">
        <span aria-hidden="true" className="absolute top-3 right-6 left-6 border-t-[3px] border-dashed border-[#1f45b5]/35" />
        {cauChuyen.map((ch, i) => (
          <li key={ch.moc} className="relative flex flex-1 flex-col items-center">
            <button type="button" onClick={() => den(i)} aria-label={`Chương ${i + 1}: ${ch.tieuDe}`} aria-current={i === trang ? 'step' : undefined}
              className="group relative -my-2.5 grid h-11 w-full max-w-11 place-items-center rounded-full">
              {/* Chấm nhỏ như cũ, vùng bấm rộng hơn cho ngón tay */}
              <span className={`grid size-6 place-items-center rounded-full border-[3px] transition-colors ${i === trang ? 'scale-125 border-[#16883f] bg-[#16883f]' : i < trang ? 'border-[#1f45b5] bg-[#1f45b5]' : 'border-[#8fa2da] bg-white group-hover:border-[#1f45b5]'}`}>
                {i === trang && <span className="size-2 rounded-full bg-white" />}
              </span>
            </button>
            <span className={`mt-1 hidden text-center text-sm leading-tight sm:block ${i === trang ? 'font-bold text-[#16883f]' : 'text-[#4a63a8]'} ${chuTay}`}>{ch.moc}</span>
          </li>
        ))}
      </ol>

      {/* Cuốn sách */}
      <div className="relative mx-auto mt-6 max-w-5xl 2xl:max-w-6xl" role="region" aria-roledescription="truyện" aria-label="Câu chuyện của Đội" tabIndex={0}
        onKeyDown={e => { if (e.key === 'ArrowRight') den(trang + 1); if (e.key === 'ArrowLeft') den(trang - 1); }}>
        <div className="relative overflow-hidden rounded-3xl bg-white shadow-[0_18px_30px_-18px_rgba(15,23,42,0.3)]">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 rounded-3xl border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
          {/* Gáy sách ở giữa */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#1f45b5]/10 to-transparent lg:block" />
          <AnimatePresence mode="wait" custom={huong} initial={false}>
            <motion.article key={trang} custom={huong}
              initial={{ opacity: 0, x: huong * 60, rotateY: huong * -8 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} exit={{ opacity: 0, x: huong * -60, rotateY: huong * 8 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
              onDragEnd={(_, info) => { if (info.offset.x < -70) den(trang + 1); else if (info.offset.x > 70) den(trang - 1); }}
              className="grid cursor-grab touch-pan-y active:cursor-grabbing lg:min-h-[27rem] lg:grid-cols-2" style={{ perspective: 1200 }}>
              {/* Trang trái: ảnh dán băng keo */}
              <div className="relative flex items-center justify-center p-6 pt-9 sm:p-10">
                <figure className={`relative mx-auto w-[92%] max-w-md rounded-sm bg-white p-2.5 pb-3 shadow-[0_12px_22px_-12px_rgba(15,23,42,0.3)] ${trang % 2 ? 'rotate-[1.5deg]' : 'rotate-[-1.5deg]'}`}>
                  <span aria-hidden="true" className="absolute -top-3.5 left-1/2 z-10 h-7 w-28 -translate-x-1/2 -rotate-2 bg-[#dff3e4]/90" />
                  <AnhPhongTo src={c.anh} alt={c.chuThich} chuThich={c.chuThich} className="aspect-[4/3] w-full object-cover" />
                  <figcaption className={`mt-2 px-1 text-center text-lg leading-6 text-balance text-[#1f45b5] ${chuTay}`}>{c.chuThich}</figcaption>
                </figure>
                <Doodle loai={c.hinh} className="top-4 left-5 size-10 -rotate-12" />
                <span className={`absolute bottom-3 left-1/2 hidden -translate-x-1/2 text-sm text-[#4a63a8] lg:block ${chuTay}`}>{trang * 2 + 1}</span>
              </div>

              {/* Trang phải: lời kể trên giấy kẻ */}
              <div className="relative flex flex-col justify-center p-6 pt-0 sm:px-10 sm:pb-10 lg:border-l-2 lg:border-dashed lg:border-[#1f45b5]/15 lg:pt-10">
                <p className={`text-sm font-bold text-[#16883f] ${chuDay}`}>Chương {trang + 1} · {c.moc}</p>
                <h3 className={`mt-1 text-3xl leading-tight font-extrabold text-[#1f45b5] sm:text-4xl ${chuDay}`}>{c.tieuDe}</h3>
                <p className={`mt-3 text-lg leading-8 text-[#1f45b5] ${chuTay}`}>{c.ke}</p>
                {trang < tong - 1
                  ? <button type="button" onClick={() => den(trang + 1)} className={`group mt-2 inline-flex min-h-11 w-fit items-center gap-1.5 text-lg text-[#16883f] ${chuTay}`}>
                      Lật sang chương sau <ChevronRight aria-hidden="true" size={18} className="transition group-hover:translate-x-1" />
                    </button>
                  : <a href="#bch" className={`group mt-2 inline-flex min-h-11 w-fit items-center gap-1.5 text-lg text-[#16883f] ${chuTay}`}>
                      Gặp Ban điều hành của Đội <ChevronRight aria-hidden="true" size={18} className="transition group-hover:translate-x-1" />
                    </a>}
                <span className={`absolute right-5 bottom-3 text-sm text-[#4a63a8] ${chuTay}`}>{trang * 2 + 2}</span>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Nút lật trang */}
        {[[-1, 'Chương trước', ChevronLeft, '-left-6'], [1, 'Chương sau', ChevronRight, '-right-6']].map(([b, nhan, Icon, cho]) => {
          const B = Icon as typeof ChevronLeft;
          const tat = b === -1 ? trang === 0 : trang === tong - 1;
          return (
            <button key={String(nhan)} type="button" onClick={() => den(trang + (b as number))} disabled={tat} aria-label={nhan as string}
              className={`absolute top-1/2 z-20 hidden size-11 -translate-y-1/2 place-items-center sm:grid rounded-full bg-[#1f45b5] text-white ring-4 ring-white transition-colors hover:bg-[#17368f] disabled:pointer-events-none disabled:opacity-0 ${cho as string}`}>
              <B aria-hidden="true" size={24} />
            </button>
          );
        })}
        <div className="mt-3 flex items-center justify-center gap-3">
          <button type="button" onClick={() => den(trang - 1)} disabled={trang === 0} aria-label="Chương trước" className="grid size-11 place-items-center rounded-full bg-[#1f45b5] text-white disabled:opacity-30 sm:hidden"><ChevronLeft aria-hidden="true" size={20} /></button>
          <p className={`text-center text-base text-[#4a63a8] ${chuTay}`} aria-live="polite">Chương {trang + 1}/{tong}<span className="hidden sm:inline"> · vuốt hoặc bấm mũi tên để lật trang</span></p>
          <button type="button" onClick={() => den(trang + 1)} disabled={trang === tong - 1} aria-label="Chương sau" className="grid size-11 place-items-center rounded-full bg-[#1f45b5] text-white disabled:opacity-30 sm:hidden"><ChevronRight aria-hidden="true" size={20} /></button>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link href="/cauchuyen" className={`group inline-flex items-center gap-2 rounded-full bg-[#16883f] px-6 py-2.5 text-lg font-bold text-white transition-colors hover:bg-[#13703a] ${chuDay}`}>
            Xem tất cả câu chuyện của Đội <ChevronRight aria-hidden="true" size={20} className="transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
