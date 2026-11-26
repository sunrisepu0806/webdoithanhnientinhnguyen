'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ImageOff, ZoomIn, ZoomOut } from 'lucide-react';
import { AnhPhongTo } from './ChuyenDong';
import { diemDen } from './diem-den';
import { BIEN, KHUNG, chieu, huyen } from './ban-do-binh-dinh';

const NAVY = '#1e3a8a';
const CAM = '#f97316';
const MAU_HUYEN = ['#cfe1fa', '#b9d4f6', '#a3c6f3', '#dbe8fc', '#c3dbf8', '#acccf4', '#d4e4fa', '#b2cff5', '#c9defa', '#9fc3f2', '#bdd6f7'];

// Khi phóng to: đưa vùng TP. Quy Nhơn (từ Nhơn Lý xuống đảo Cù Lao Xanh) vào giữa khung.
const TAM_QN = chieu(13.752, 109.255);
const K = 3.6;
const BIEN_DOI_PHONG = `translate(${KHUNG.rong / 2 - TAM_QN.x * K}px, ${KHUNG.cao / 2 - TAM_QN.y * K}px) scale(${K})`;
const VUNG_QN = { x: TAM_QN.x - 45, y: TAM_QN.y - 115, w: 105, h: 215 };
const CHUYEN = 'transform 0.9s cubic-bezier(.22,1,.36,1)';
// Nghiêng đầu ghim ở trung tâm Quy Nhơn để không chồng lên nhau (dấu x vẫn đúng chỗ)
const LECH: Record<number, number> = { 3: 20, 4: -24, 5: 24, 6: -30, 7: 24 };
const CHU_QN = [
  { ten: 'NHƠN LÝ', lat: 13.905, lon: 109.24 },
  { ten: 'TP. QUY NHƠN', lat: 13.715, lon: 109.2 },
  { ten: 'ĐẢO CÙ LAO XANH', lat: 13.595, lon: 109.35 },
  { ten: 'TUY PHƯỚC', lat: 13.86, lon: 109.13 },
];

function Ghim({ so, dangChon, onChon, ten, chuDay, ty = 1, lech = 0 }: { so: number; dangChon: boolean; onChon: () => void; ten: string; chuDay: string; ty?: number; lech?: number }) {
  return (
    <g style={{ transform: `scale(${ty})`, transition: CHUYEN }} className="cursor-pointer" onClick={onChon} role="button" tabIndex={0}
      aria-label={`Điểm ${so}: ${ten}`} aria-pressed={dangChon}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChon(); } }}>
      <path d="M-7 -7 L7 7 M7 -7 L-7 7" stroke={CAM} strokeWidth="5" strokeLinecap="round" />
      <path d={`M0 -5 L${lech} -28`} stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" />
      <g style={{ transform: `translate(${lech}px, 0px)${dangChon ? ' scale(1.25)' : ''}`, transition: 'transform .25s cubic-bezier(.34,1.56,.64,1)' }}>
        <circle cx="0" cy="-44" r="17" fill={dangChon ? CAM : NAVY} stroke="#fff" strokeWidth="3.5" />
        <text x="0" y="-38" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff" className={chuDay}>{so}</text>
      </g>
    </g>
  );
}

export default function BanDo({ chuTay, chuDay }: { chuTay: string; chuDay: string }) {
  const [chon, setChon] = useState(diemDen.length - 1);
  const [phong, setPhong] = useState(false);
  const hd = diemDen[chon];
  const soQN = diemDen.filter(d => d.trongQuyNhon).length;
  const chonDiem = (i: number) => { setChon(i); setPhong(diemDen[i].trongQuyNhon); };
  const ty = phong ? 1 / K : 1; // giữ ghim cùng cỡ khi bản đồ phóng to

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_21rem] lg:items-center">
      <div className="relative overflow-hidden rounded-[2rem]">
        <svg viewBox={`0 0 ${KHUNG.rong} ${KHUNG.cao}`} className="mx-auto block max-h-[86vh] w-full" role="img" aria-label="Bản đồ tỉnh Bình Định cũ và các nơi Đội đã đến">
          <defs>
            <pattern id="bd-song" width="64" height="28" patternUnits="userSpaceOnUse">
              <path d="M4 14 q14 -10 28 0 t28 0" stroke="#8db8ee" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </pattern>
          </defs>

          <g style={{ transform: phong ? BIEN_DOI_PHONG : 'none', transition: CHUYEN }}>
            {/* Biển phía đông, bám theo đường bờ thật */}
            <path d={BIEN} fill="#bcd6f6" />
            <path d={BIEN} fill="url(#bd-song)" />

            {/* 11 huyện, thị xã, thành phố của Bình Định cũ */}
            <g filter={phong ? undefined : 'url(#net-tay)'}>
              {huyen.map((h, i) => <path key={h.ten} d={h.d} fill={MAU_HUYEN[i % MAU_HUYEN.length]} stroke="#fff" strokeWidth={phong ? 1.2 : 3} strokeLinejoin="round" style={{ transition: 'stroke-width .6s' }} />)}
            </g>

            {/* Chữ toàn tỉnh: mờ dần khi phóng to */}
            <g style={{ opacity: phong ? 0 : 1, transition: 'opacity .4s' }} aria-hidden={phong}>
              {huyen.filter(h => h.ten !== 'TP. Quy Nhơn').map(h => (
                <text key={h.ten} x={h.cx} y={h.cy} textAnchor="middle" fontSize="17" fontWeight="800" fill={NAVY} className={chuDay}
                  style={{ paintOrder: 'stroke' }} stroke="#fff" strokeWidth="4" strokeOpacity="0.6">{h.ten.toUpperCase()}</text>
              ))}
              <text x={KHUNG.rong - 95} y={KHUNG.cao - 120} textAnchor="middle" className={chuTay} fontSize="30" fill={NAVY} transform={`rotate(-8 ${KHUNG.rong - 95} ${KHUNG.cao - 120})`}>Biển Đông</text>
              <text x="270" y="22" textAnchor="middle" fontSize="15" fontWeight="700" letterSpacing="3" fill={NAVY} opacity="0.45" className={chuDay}>QUẢNG NGÃI</text>
              <text x="330" y={KHUNG.cao - 6} textAnchor="middle" fontSize="15" fontWeight="700" letterSpacing="3" fill={NAVY} opacity="0.45" className={chuDay}>PHÚ YÊN</text>
              <text x="22" y="560" textAnchor="middle" fontSize="15" fontWeight="700" letterSpacing="3" fill={NAVY} opacity="0.45" className={chuDay} transform="rotate(-90 22 560)">GIA LAI (cũ)</text>
            </g>

            {/* Vùng Quy Nhơn: bấm để phóng to */}
            <g style={{ opacity: phong ? 0 : 1, transition: 'opacity .4s', pointerEvents: phong ? 'none' : 'auto' }} className="cursor-zoom-in"
              onClick={() => setPhong(true)} role="button" tabIndex={phong ? -1 : 0} aria-label={`Phóng to TP. Quy Nhơn (${soQN} điểm)`}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPhong(true); } }}>
              <rect x={VUNG_QN.x} y={VUNG_QN.y} width={VUNG_QN.w} height={VUNG_QN.h} rx="14" fill="#fff" fillOpacity="0.3" stroke={NAVY} strokeWidth="3" strokeDasharray="8 6" />
              <g transform={`translate(${VUNG_QN.x + VUNG_QN.w + 8} ${VUNG_QN.y + 34})`}>
                <rect x="0" y="-24" width="150" height="48" rx="24" fill={NAVY} />
                <text x="75" y="-4" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff" className={chuDay}>TP. QUY NHƠN</text>
                <text x="75" y="14" textAnchor="middle" fontSize="12" fill="#bfdbfe" className={chuDay}>{soQN} điểm · bấm để xem</text>
              </g>
            </g>

            {/* Chữ trong vùng Quy Nhơn khi phóng to */}
            <g style={{ opacity: phong ? 1 : 0, transition: 'opacity .5s .3s' }} aria-hidden={!phong}>
              {CHU_QN.map(c => {
                const p = chieu(c.lat, c.lon);
                return <text key={c.ten} x={p.x} y={p.y} textAnchor="middle" fontSize={15 / K} fontWeight="800" fill={NAVY} className={chuDay} style={{ paintOrder: 'stroke' }} stroke="#fff" strokeWidth={4 / K} strokeOpacity="0.7">{c.ten}</text>;
              })}
            </g>

            {/* Ghim: toàn tỉnh chỉ hiện điểm ngoài Quy Nhơn; khi phóng to thì hiện các điểm trong Quy Nhơn */}
            {diemDen.map((d, i) => {
              const p = chieu(d.lat, d.lon);
              const hien = phong ? d.trongQuyNhon : !d.trongQuyNhon;
              return (
                <g key={d.so} transform={`translate(${p.x} ${p.y})`} style={{ opacity: hien ? 1 : 0, transition: 'opacity .4s', pointerEvents: hien ? 'auto' : 'none' }}>
                  <Ghim so={d.so} ten={d.ten} dangChon={i === chon} onChon={() => chonDiem(i)} chuDay={chuDay} ty={ty} lech={phong && d.trongQuyNhon ? LECH[d.so] ?? 0 : 0} />
                </g>
              );
            })}
          </g>
        </svg>

        {/* Chú thích */}
        <div className="absolute top-[2%] left-[2%] hidden w-48 rounded-2xl bg-white/75 p-3 text-[#1e3a8a] backdrop-blur-sm sm:block">
          <p className={`text-xl font-extrabold tracking-wide ${chuDay}`}>CHÚ THÍCH</p>
          <ul className="mt-1 space-y-1.5 text-xs font-semibold">
            <li className="flex items-center gap-2"><span className="text-lg leading-none font-black text-orange-500">✕</span> Nơi Đội đã đến</li>
            <li className="flex items-center gap-2"><span className="grid size-5 place-items-center rounded-full bg-[#1e3a8a] text-[10px] text-white">1</span> Thứ tự theo thời gian</li>
            <li className="flex items-center gap-2"><span className="h-3.5 w-5 rounded border-2 border-dashed border-[#1e3a8a]" /> Bấm để phóng to</li>
          </ul>
        </div>

        {/* Nút phóng to / thu nhỏ */}
        <button type="button" onClick={() => setPhong(p => !p)}
          className={`absolute top-[2%] right-[2%] inline-flex items-center gap-2 rounded-full bg-[#1e3a8a] px-4 py-2.5 text-base font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#172f70] ${chuDay}`}>
          {phong ? <><ZoomOut aria-hidden="true" size={18} /> Xem toàn tỉnh</> : <><ZoomIn aria-hidden="true" size={18} /> Phóng to Quy Nhơn</>}
        </button>

        <a href="#ho-chieu" className="group absolute bottom-[6%] left-[2%] block w-16 -rotate-12 transition hover:rotate-0 sm:w-20" aria-label="Mở hộ chiếu tình nguyện">
          <span className="block aspect-[3/4] rounded-lg bg-[#1e3a8a] p-1.5 shadow-lg ring-2 ring-white">
            <span className="flex h-full flex-col items-center justify-center gap-1 rounded-md border border-sky-300/60 text-center">
              <img src="/logo.png" alt="" className="size-6 rounded-full sm:size-8" />
              <span className={`text-[8px] leading-none font-extrabold tracking-wider text-sky-100 sm:text-[10px] ${chuDay}`}>HỘ CHIẾU</span>
            </span>
          </span>
          <span aria-hidden="true" className="absolute -top-2 left-3 h-4 w-10 rotate-6 bg-amber-200/90" />
        </a>
        <p className={`mt-1 text-right text-sm text-[#1e3a8a]/60 ${chuTay}`}>Ranh giới tỉnh Bình Định cũ (trước 1/7/2025) · nguồn: geoBoundaries, OCHA</p>
      </div>

      <aside aria-live="polite" className="relative rounded-[1.5rem] bg-white/80 p-5">
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[1.5rem] border-[2.5px] border-[#1e3a8a] [filter:url(#net-tay)]" />
        <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 bg-sky-200/80" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={hd.so} initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -36 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
            {hd.anh
              ? <div className="rounded-xl"><AnhPhongTo src={hd.anh} alt={hd.chuThichAnh ?? hd.ten} chuThich={hd.chuThichAnh} className="aspect-[4/3] w-full object-cover" /></div>
              : <div className="grid aspect-[4/3] place-items-center rounded-xl bg-blue-50 px-6 text-center text-sm text-[#1e3a8a]/60"><span><ImageOff aria-hidden="true" className="mx-auto mb-1" />Chưa có ảnh trên web, xem ảnh trong bài viết</span></div>}
            <p className={`mt-4 text-sm font-extrabold tracking-widest text-orange-500 ${chuDay}`}>ĐIỂM {hd.so}</p>
            <h3 className={`text-3xl leading-none font-extrabold text-[#1e3a8a] ${chuDay}`}>{hd.ten}</h3>
            <p className={`mt-1 text-lg text-sky-700 ${chuTay}`}>{hd.ngay} · {hd.noi}{hd.ganDung ? ' *' : ''}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{hd.moTa}</p>
            {hd.baiViet && <a href={hd.baiViet} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#1e3a8a] underline decoration-sky-300 underline-offset-4 hover:decoration-[#1e3a8a]">Đọc bài trên fanpage <ArrowUpRight aria-hidden="true" size={15} /></a>}
            {hd.ganDung && <p className="mt-2 text-xs text-slate-400">* Vị trí ghim chỉ đúng tới mức huyện.</p>}
          </motion.div>
        </AnimatePresence>
        <div className="mt-4 flex flex-wrap gap-2">
          {diemDen.map((g, i) => (
            <button key={g.so} type="button" onClick={() => chonDiem(i)} aria-pressed={i === chon} aria-label={`Điểm ${g.so}: ${g.ten}`}
              className={`grid size-9 place-items-center rounded-full text-base font-extrabold transition ${chuDay} ${i === chon ? 'bg-orange-500 text-white' : 'bg-blue-50 text-[#1e3a8a] hover:bg-blue-100'}`}>{g.so}</button>
          ))}
        </div>
      </aside>
    </div>
  );
}
