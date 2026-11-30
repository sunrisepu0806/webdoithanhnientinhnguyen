'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ImageOff, Newspaper, ZoomIn, ZoomOut } from 'lucide-react';
import { AnhPhongTo } from './ChuyenDong';
import { VienTemThu } from './TrangTri';
import { diemDen } from './diem-den';
import { KHUNG, chieu, huyen, lanCan } from './ban-do-binh-dinh';

const NAVY = '#1f45b5';
const CAM = '#16883f';
// Nền biển phủ kín khung (màn hình rộng hơn bản đồ thì hai bên vẫn là biển có sóng)
const BIEN_NEN = {
  backgroundColor: '#a9c4ef',
  backgroundImage: `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="28"><path d="M4 14 q14 -10 28 0 t28 0" stroke="#c7d7f5" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>')}")`,
};
const MAU_HUYEN = ['#d3def8', '#c3d2f4', '#dfe7fa', '#cbd8f6', '#d8e2f9', '#bfcff3', '#e3eafb', '#c8d6f5', '#d0dcf7', '#c5d4f5', '#dae4f9'];

// Khi phóng to: đưa vùng TP. Quy Nhơn (từ Nhơn Lý xuống đảo Cù Lao Xanh) vào giữa khung.
const TAM_QN = chieu(13.752, 109.255);
const K = 3.6;
const BIEN_DOI_PHONG = `translate(${KHUNG.rong / 2 - TAM_QN.x * K}px, ${KHUNG.cao / 2 - TAM_QN.y * K}px) scale(${K})`;
const VUNG_QN = { x: TAM_QN.x - 45, y: TAM_QN.y - 115, w: 105, h: 215 };
const CHUYEN = 'transform 0.9s cubic-bezier(.22,1,.36,1)';
// Nghiêng đầu ghim ở trung tâm Quy Nhơn để không chồng lên nhau (dấu x vẫn đúng chỗ)
const LECH: Record<number, number> = { 4: 4, 5: -24, 6: 24, 7: 40, 9: -36, 10: 24 };
const CHU_QN = [
  { ten: 'NHƠN LÝ', lat: 13.905, lon: 109.24 },
  { ten: 'TP. QUY NHƠN', lat: 13.715, lon: 109.2 },
  { ten: 'ĐẢO CÙ LAO XANH', lat: 13.595, lon: 109.35 },
  { ten: 'TUY PHƯỚC', lat: 13.86, lon: 109.13 },
];

// Hai quần đảo Hoàng Sa, Trường Sa của Việt Nam: ngôi sao vẽ tay (cùng nét với các hình trang trí) ngoài Biển Đông
const SAO = 'M0 -23 L6 -6 L24 -6 L10 5 L15 23 L0 12 L-15 23 L-10 5 L-24 -6 L-6 -6 Z';
function QuanDao({ x, y, ten, xoay, chuTay }: { x: number; y: number; ten: string; xoay: number; chuTay: string }) {
  return (
    <g transform={`translate(${x} ${y})`} role="img" aria-label={`Quần đảo ${ten} (Việt Nam)`}>
      <g transform={`rotate(${xoay})`} filter="url(#net-tay)">
        <path d={SAO} fill="#ffd54a" stroke={NAVY} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
      </g>
      <text y="50" textAnchor="middle" fontSize="22" fill={NAVY} className={chuTay} style={{ paintOrder: 'stroke' }} stroke="#fff" strokeWidth="5" strokeLinejoin="round">QĐ. {ten}</text>
      <text y="72" textAnchor="middle" fontSize="17" fill={NAVY} className={chuTay} style={{ paintOrder: 'stroke' }} stroke="#fff" strokeWidth="5" strokeLinejoin="round">(Việt Nam)</text>
    </g>
  );
}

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
    <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)_19rem] lg:items-start xl:grid-cols-[15rem_minmax(0,1fr)_20rem] 2xl:grid-cols-[17rem_minmax(0,1fr)_23rem] 2xl:gap-8">
      {/* Cột trái: chú thích và danh sách điểm đến */}
      <div className="order-3 lg:order-1 lg:sticky lg:top-24">
        <p className={`inline-block -rotate-2 rounded-xl bg-[#1f45b5] px-4 py-1.5 text-lg font-extrabold tracking-wide text-white uppercase shadow-[3px_3px_0_#dbe4f8] ${chuDay}`}>Chú thích</p>
        <ul className="mt-3 space-y-1.5 text-sm font-semibold text-[#1f45b5]">
          <li className="flex items-center gap-2"><span className="w-5 text-center text-lg leading-none font-black text-[#16883f]">✕</span> Nơi Đội đã đến</li>
          <li className="flex items-center gap-2"><span className="grid size-5 place-items-center rounded-full bg-[#1f45b5] text-[10px] text-white">1</span> Thứ tự theo thời gian</li>
          <li className="flex items-center gap-2"><span className="h-3.5 w-5 rounded border-2 border-dashed border-[#1f45b5]" /> Bấm để phóng to</li>
        </ul>
        <p className={`mt-4 inline-block rotate-1 rounded-xl bg-[#1f45b5] px-4 py-1.5 text-lg font-extrabold tracking-wide text-white uppercase shadow-[3px_3px_0_#1f45b5] ${chuDay}`}>Điểm đến</p>
        <ol className="mt-2 grid gap-0.5 sm:grid-cols-2 lg:max-h-[calc(100svh-22rem)] lg:grid-cols-1 lg:overflow-y-auto lg:pr-1">
          {diemDen.map((g, i) => (
            <li key={g.so}>
              <button type="button" onClick={() => chonDiem(i)} aria-pressed={i === chon}
                className={`group flex w-full items-center gap-2 rounded-xl px-2 py-1 text-left transition ${i === chon ? 'bg-white shadow-[2px_2px_0_#1f45b5]' : 'hover:bg-white/60'}`}>
                <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-extrabold transition ${chuDay} ${i === chon ? 'bg-[#16883f] text-white' : 'bg-[#1f45b5] text-white group-hover:scale-110'}`}>{g.so}</span>
                <span className={`truncate text-sm leading-tight font-bold text-[#1f45b5] ${chuDay}`} title={g.ten}>{g.ten}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <VienTemThu bo="rounded-[2rem]" className="order-1 lg:order-2"><div className="relative overflow-hidden rounded-[2rem]" style={BIEN_NEN}>
        <svg viewBox={`0 0 ${KHUNG.rong} ${KHUNG.cao}`} className="mx-auto block max-h-[calc(100svh-15rem)] min-h-[22rem] w-full" role="img" aria-label="Bản đồ tỉnh Bình Định cũ và các nơi Đội đã đến">
          <defs>
            <pattern id="bd-song" width="64" height="28" patternUnits="userSpaceOnUse">
              <path d="M4 14 q14 -10 28 0 t28 0" stroke="#c7d7f5" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </pattern>
          </defs>

          <g style={{ transform: phong ? BIEN_DOI_PHONG : 'none', transition: CHUYEN }}>
            {/* Nền là biển; đất liền là các huyện thật bên dưới */}
            <rect x={-KHUNG.rong} y={-KHUNG.cao} width={KHUNG.rong * 3} height={KHUNG.cao * 3} fill="#a9c4ef" />
            <rect x={-KHUNG.rong} y={-KHUNG.cao} width={KHUNG.rong * 3} height={KHUNG.cao * 3} fill="url(#bd-song)" />

            {/* Huyện giáp ranh thuộc tỉnh khác */}
            <g fill="#f3f8f3" stroke="#cfe3d3" strokeWidth={phong ? 0.6 : 1.5} strokeLinejoin="round">
              {lanCan.map(h => <path key={h.ten} d={h.d} />)}
            </g>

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
              <motion.rect x={VUNG_QN.x} y={VUNG_QN.y} width={VUNG_QN.w} height={VUNG_QN.h} rx="14" fill="none" stroke="#16883f" strokeWidth="3"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }} animate={{ scale: [1, 1.12, 1], opacity: [0.8, 0, 0.8] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }} />
              <rect x={VUNG_QN.x} y={VUNG_QN.y} width={VUNG_QN.w} height={VUNG_QN.h} rx="14" fill="#fff" fillOpacity="0.3" stroke={NAVY} strokeWidth="3" strokeDasharray="8 6" />
              <g transform={`translate(${VUNG_QN.x + VUNG_QN.w + 8} ${VUNG_QN.y + 34})`}>
                <rect x="0" y="-24" width="150" height="48" rx="24" fill={NAVY} />
                <text x="75" y="-4" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff" className={chuDay}>TP. QUY NHƠN</text>
                <text x="75" y="14" textAnchor="middle" fontSize="12" fill="#dbe4f8" className={chuDay}>{soQN} điểm · bấm để xem</text>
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
                  <motion.g key={String(phong)} initial={{ y: -70 / (phong ? K : 1), opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 15, delay: (phong ? 0.55 : 0.3) + i * 0.09 }}>
                  <Ghim so={d.so} ten={d.ten} dangChon={i === chon} onChon={() => chonDiem(i)} chuDay={chuDay} ty={ty} lech={phong && d.trongQuyNhon ? LECH[d.so] ?? 0 : 0} />
                  </motion.g>
                </g>
              );
            })}
          </g>

          {/* Hoàng Sa, Trường Sa: ẩn khi đang phóng to Quy Nhơn */}
          <g style={{ opacity: phong ? 0 : 1, transition: 'opacity .4s' }} aria-hidden={phong}>
            <QuanDao x={668} y={190} ten="Hoàng Sa" xoay={-10} chuTay={chuTay} />
            <QuanDao x={668} y={455} ten="Trường Sa" xoay={8} chuTay={chuTay} />
          </g>
        </svg>


        {/* Nút phóng to / thu nhỏ */}
        <button type="button" onClick={() => setPhong(p => !p)}
          className={`absolute top-[2%] right-[2%] inline-flex items-center gap-2 rounded-full bg-[#1f45b5] px-4 py-2.5 text-base font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#17368f] ${chuDay}`}>
          {phong ? <><ZoomOut aria-hidden="true" size={18} /> Xem toàn tỉnh</> : <><ZoomIn aria-hidden="true" size={18} /> Phóng to Quy Nhơn</>}
        </button>

        <a href="#hochieu" className="group absolute bottom-[13%] left-[2%] hidden w-16 sm:block -rotate-12 transition hover:rotate-0 sm:w-20" aria-label="Mở hộ chiếu tình nguyện">
          <span className="block aspect-[3/4] rounded-lg bg-[#1f45b5] p-1.5 shadow-lg ring-2 ring-white">
            <span className="flex h-full flex-col items-center justify-center gap-1 rounded-md border border-white/40 text-center">
              <img src="/logo.png" alt="" className="size-6 rounded-full sm:size-8" />
              <span className={`text-[8px] leading-none font-extrabold tracking-wider text-white sm:text-[10px] ${chuDay}`}>HỘ CHIẾU</span>
            </span>
          </span>
          <span aria-hidden="true" className="absolute -top-2 left-3 h-4 w-10 rotate-6 bg-[#dbe4f8]/90" />
        </a>
        <p className={`mt-2 flex items-center justify-center gap-2 px-3 text-center text-base font-extrabold text-[#1f45b5] sm:text-lg lg:text-[15px] xl:text-lg ${chuDay}`}>
          <svg aria-hidden="true" viewBox="0 0 30 20" className="h-5 w-[30px] shrink-0 rounded-[3px] shadow-sm sm:h-6 sm:w-9"><rect width="30" height="20" fill="#da251d" /><path d="M15 4.2 L16.6 8.9 L21.5 8.9 L17.5 11.8 L19 16.5 L15 13.6 L11 16.5 L12.5 11.8 L8.5 8.9 L13.4 8.9 Z" fill="#ffcd00" /></svg>
          Hoàng Sa, Trường Sa là của Việt Nam
        </p>
        <p className={`mt-1 text-right text-sm text-[#1f45b5]/60 ${chuTay}`}>Ranh giới tỉnh Bình Định cũ (trước 1/7/2025) · nguồn: geoBoundaries, OCHA</p>
      </div></VienTemThu>

      <aside aria-live="polite" className="relative order-2 rounded-[1.5rem] bg-white p-5 lg:sticky lg:top-24 lg:order-3">
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[1.5rem] border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
        <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 bg-[#c9d6f5]/90" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={hd.so} initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -36 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
            {hd.anh
              ? <div className="rounded-xl"><AnhPhongTo src={hd.anh} alt={hd.chuThichAnh ?? hd.ten} chuThich={hd.chuThichAnh} className="aspect-[16/10] w-full object-cover" /></div>
              : <div className="grid aspect-[16/10] place-items-center rounded-xl bg-[#dbe4f8] px-6 text-center text-sm text-[#1f45b5]/60"><span><ImageOff aria-hidden="true" className="mx-auto mb-1" />Chưa có ảnh trên web, xem ảnh trong bài viết</span></div>}
            <p className={`mt-4 text-sm font-extrabold tracking-widest text-[#16883f] ${chuDay}`}>ĐIỂM {hd.so}</p>
            <h3 className={`text-3xl leading-none font-extrabold text-[#1f45b5] ${chuDay}`}>{hd.ten}</h3>
            <p className={`mt-1 text-lg text-[#1f45b5]/75 ${chuTay}`}>{hd.ngay} · {hd.noi}{hd.ganDung ? ' *' : ''}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{hd.moTa}</p>
            <Link href={`/diemden/${hd.so}`} className={`mt-3 mr-4 inline-flex items-center gap-1 rounded-full bg-[#1f45b5] px-4 py-2 text-sm font-bold text-white transition hover:-translate-y-0.5 ${chuDay}`}>Xem trang điểm đến →</Link>
            {hd.baiViet && <a href={hd.baiViet} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#1f45b5] underline decoration-[#dbe4f8] underline-offset-4 hover:decoration-[#1f45b5]">Đọc bài trên fanpage <ArrowUpRight aria-hidden="true" size={15} /></a>}
            {hd.lenBao && (
              <a href={hd.lenBao.link} target="_blank" rel="noopener noreferrer"
                className="group mt-4 flex -rotate-1 items-center gap-3 rounded-xl border-2 border-dashed border-[#16883f] bg-[#f3fbf5] px-3 py-2 transition hover:rotate-0">
                <Newspaper aria-hidden="true" size={22} className="shrink-0 text-[#16883f]" />
                <span className="leading-tight">
                  <span className={`block text-sm font-extrabold text-[#16883f] uppercase ${chuDay}`}>Lên báo!</span>
                  <span className={`block text-base text-[#1f45b5] ${chuTay}`}>{hd.lenBao.bao} kể lại chuyến đi · {hd.lenBao.ngay}</span>
                </span>
                <ArrowUpRight aria-hidden="true" size={16} className="ml-auto shrink-0 text-[#16883f] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
            {hd.ganDung && <p className="mt-2 text-xs text-slate-400">* Vị trí ghim chỉ đúng tới mức huyện.</p>}
          </motion.div>
        </AnimatePresence>
      </aside>
    </div>
  );
}
