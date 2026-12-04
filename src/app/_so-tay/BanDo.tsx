'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useBatHieuUng } from './CheDoHieuUng';
import { ArrowUpRight, ImageOff, Newspaper, ZoomIn, ZoomOut } from 'lucide-react';
import { AnhPhongTo } from './ChuyenDong';
import { VienTemThu } from './TrangTri';
import type { DiemDen } from './diem-den';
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
const LECH: Record<number, number> = { 4: 4, 5: -24, 6: -36, 7: 40, 9: -80, 10: 24 };
const CHU_QN = [
  { ten: 'Nhơn Lý', lat: 13.8836, lon: 109.3377 },
  { ten: 'TP. Quy Nhơn', lat: 13.715, lon: 109.2 },
  { ten: 'Đảo Cù Lao Xanh', lat: 13.595, lon: 109.35 },
  { ten: 'Tuy Phước', lat: 13.86, lon: 109.13 },
];

// Chỗ đặt tên huyện: chỉnh riêng các huyện có ghim hoặc có tên dài để chữ không bị che
const CHO_TEN: Record<string, [number, number]> = {
  'An Nhơn': [317, 617], 'Hoài Nhơn': [309, 181], 'Phù Cát': [346, 494], 'Tây Sơn': [223, 579], 'Tuy Phước': [366, 673], 'Vĩnh Thạnh': [130, 357],
};
// Cỡ chữ theo đơn vị SVG: trên điện thoại bản đồ thu nhỏ còn khoảng 0,42 lần nên chữ phải lớn hơn để vẫn đọc được
const CO_TEN = 'text-[26px] sm:text-[19px] thap:text-[26px]';

// Hai quần đảo Hoàng Sa, Trường Sa của Việt Nam: ngôi sao vẽ tay (cùng nét với các hình trang trí) ngoài Biển Đông
const SAO = 'M0 -23 L6 -6 L24 -6 L10 5 L15 23 L0 12 L-15 23 L-10 5 L-24 -6 L-6 -6 Z';
function QuanDao({ x, y, ten, xoay, chuTay }: { x: number; y: number; ten: string; xoay: number; chuTay: string }) {
  return (
    <g transform={`translate(${x} ${y})`} role="img" aria-label={`Quần đảo ${ten} (Việt Nam)`}>
      <g transform={`rotate(${xoay})`} filter="url(#net-tay)">
        <path d={SAO} fill="#ffd54a" stroke={NAVY} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
      </g>
      <text y="54" textAnchor="middle" fill={NAVY} className={`text-[28px] sm:text-[22px] thap:text-[28px] ${chuTay}`} style={{ paintOrder: 'stroke' }} stroke="#fff" strokeWidth="5" strokeLinejoin="round">QĐ. {ten}</text>
      <text y="82" textAnchor="middle" fill={NAVY} className={`text-[26px] sm:text-[19px] thap:text-[26px] ${chuTay}`} style={{ paintOrder: 'stroke' }} stroke="#fff" strokeWidth="5" strokeLinejoin="round">(Việt Nam)</text>
    </g>
  );
}

// Thẻ xem nhanh (máy tính): thử bốn phía quanh ghim, chọn phía không tràn khung và ít che ghim khác nhất
const THE = { rong: 240, cao: 268, cach: 14 };
function choDatThe(khung: HTMLElement, neo: Element) {
  const k = khung.getBoundingClientRect();
  const n = neo.getBoundingClientRect();
  const giuaX = n.left + n.width / 2 - k.left;
  const giuaY = n.top + n.height / 2 - k.top;
  const gioiHan = (v: number, toiDa: number) => Math.max(8, Math.min(v, toiDa - 8));
  const ngang = gioiHan(giuaX - THE.rong / 2, k.width - THE.rong);
  const doc = gioiHan(giuaY - THE.cao / 2, k.height - THE.cao);
  const cacCho = [
    { x: n.right - k.left + THE.cach, y: doc },
    { x: n.left - k.left - THE.cach - THE.rong, y: doc },
    { x: ngang, y: n.bottom - k.top + THE.cach },
    { x: ngang, y: n.top - k.top - THE.cach - THE.cao },
  ];
  const ghimKhac = [...khung.querySelectorAll('[data-ghim]:not([aria-hidden="true"])')].filter(g => g !== neo).map(g => g.getBoundingClientRect());
  const diem = ({ x, y }: { x: number; y: number }) => {
    const tran = x < 0 || y < 0 || x + THE.rong > k.width || y + THE.cao > k.height ? 100 : 0;
    const che = ghimKhac.filter(g => g.left - k.left < x + THE.rong && g.right - k.left > x && g.top - k.top < y + THE.cao && g.bottom - k.top > y).length;
    return tran + che;
  };
  const cho = cacCho.reduce((tot, c) => (diem(c) < diem(tot) ? c : tot));
  // Mở từ danh sách khi ghim đã cuộn khuất: kéo thẻ xuống phần bản đồ còn thấy (dưới thanh trên cùng)
  return { x: gioiHan(cho.x, k.width - THE.rong), y: Math.min(Math.max(cho.y, 92 - k.top), k.height - THE.cao - 8) };
}

type XemNhanh = { i: number; x: number; y: number };

const VUNG_BAM = 66;
function Ghim({ so, dangChon, noiBat, onChon, onXem, onThoi, ten, chuDay, hien, ty = 1, lech = 0 }: {
  so: number; hien: boolean; dangChon: boolean; noiBat: boolean; onChon: () => void; onXem: () => void; onThoi: () => void; ten: string; chuDay: string; ty?: number; lech?: number;
}) {
  return (
    <g style={{ transform: `scale(${ty})`, transition: CHUYEN }} className="cursor-pointer" onClick={onChon} role="button" tabIndex={hien ? 0 : -1} aria-hidden={!hien} data-ghim={so}
      aria-label={`Điểm ${so}: ${ten}`}
      onPointerEnter={e => { if (e.pointerType === 'mouse') onXem(); }} onPointerLeave={onThoi} onFocus={onXem} onBlur={onThoi}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChon(); } }}>
      <path d="M-7 -7 L7 7 M7 -7 L-7 7" stroke={CAM} strokeWidth="5" strokeLinecap="round" />
      <path d={`M0 -5 L${lech} -28`} stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" />
      <g transform={`translate(${lech} 0)`}><g className={`transition-transform duration-200 ${dangChon ? 'max-lg:scale-125' : ''} ${noiBat ? 'lg:scale-125' : ''}`}>
        <circle cx="0" cy="-44" r="17" stroke="#fff" strokeWidth="3.5" className={`${dangChon ? 'max-lg:fill-[#16883f]' : 'max-lg:fill-[#1f45b5]'} ${noiBat ? 'lg:fill-[#16883f]' : 'lg:fill-[#1f45b5]'}`} />
        <text x="0" y="-44" dy="0.35em" textAnchor="middle" fontWeight="800" fill="#fff" className={`text-[25px] sm:text-[20px] thap:text-[25px] ${chuDay}`}>{so}</text>
      </g></g>
    </g>
  );
}

export default function BanDo({ ds: diemDen, chuTay, chuDay }: { ds: DiemDen[]; chuTay: string; chuDay: string }) {
  const bat = useBatHieuUng();
  const router = useRouter();
  const [chon, setChon] = useState(diemDen.length - 1);
  const [phong, setPhong] = useState(false);
  const hd = diemDen[chon];
  const soQN = diemDen.filter(d => d.trongQuyNhon).length;
  const chonDiem = (i: number) => { setChon(i); setPhong(diemDen[i].trongQuyNhon); };
  // Bấm ghim: máy tính mở thẳng trang điểm đến; điện thoại, máy tính bảng hiện thẻ ngay dưới bản đồ
  const bamGhim = (i: number) => {
    if (window.matchMedia('(min-width: 1024px)').matches) router.push(`/diemden/${diemDen[i].so}`);
    else chonDiem(i);
  };
  // Thẻ xem nhanh: mở khi rê chuột hoặc dùng bàn phím tới ghim hay tên trong danh sách; Esc để đóng.
  // Điểm trong Quy Nhơn khi chưa phóng to thì neo vào khung Quy Nhơn.
  const khungBanDo = useRef<HTMLDivElement>(null);
  const [xem, setXem] = useState<XemNhanh | null>(null);
  const moXem = (i: number) => {
    const khung = khungBanDo.current;
    if (!khung || !window.matchMedia('(min-width: 1024px)').matches) return;
    const neo = khung.querySelector(`[data-ghim="${diemDen[i].so}"]:not([aria-hidden="true"])`)
      ?? (diemDen[i].trongQuyNhon ? khung.querySelector('[data-vung-qn]') : null);
    setXem(neo ? { i, ...choDatThe(khung, neo) } : null);
  };
  const dongXem = () => setXem(null);
  const reChuot = (i: number) => (e: PointerEvent) => { if (e.pointerType === 'mouse') moXem(i); };
  const dangXemNhanh = xem !== null;
  useEffect(() => {
    if (!dangXemNhanh) return;
    const phim = (e: KeyboardEvent) => { if (e.key === 'Escape') setXem(null); };
    window.addEventListener('keydown', phim);
    return () => window.removeEventListener('keydown', phim);
  }, [dangXemNhanh]);
  const doiPhong = (moi: boolean) => { setXem(null); setPhong(moi); };
  const dx = xem ? diemDen[xem.i] : null;

  // Hàng số vuốt ngang: luôn đưa điểm đang chọn vào giữa hàng (chỉ cuộn trong hàng, không cuộn trang)
  const hangSo = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const hang = hangSo.current;
    const o = hang?.children[chon] as HTMLElement | undefined;
    if (!hang || !o) return;
    hang.scrollTo({ left: o.offsetLeft - (hang.clientWidth - o.clientWidth) / 2, behavior: bat ? 'smooth' : 'instant' });
  }, [chon, bat]);
  const ty = phong ? 1 / K : 1; // giữ ghim cùng cỡ khi bản đồ phóng to

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[11.5rem_minmax(0,1fr)] lg:items-start lg:gap-x-8 lg:gap-y-10">
      {/* Cột trái (máy tính): chú thích. Điện thoại: chú thích một hàng */}
      <div className="order-4 lg:order-1 lg:sticky lg:top-24">
        <p className={`hidden rounded-xl bg-[#1f45b5] px-4 py-1.5 text-lg font-extrabold text-white lg:inline-block ${chuDay}`}>Chú thích</p>
        <ul aria-label="Chú thích bản đồ" className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-sm font-semibold text-[#1f45b5] lg:mt-5 lg:block lg:space-y-5 lg:text-base thap:mt-3 thap:space-y-3 thap:text-sm">
          <li className="flex items-center gap-2 lg:gap-3"><span className="w-5 text-center text-lg leading-none font-black text-[#16883f]">✕</span> Nơi Đội đã đến</li>
          <li className="flex items-center gap-2 lg:gap-3"><span className="grid size-5 place-items-center rounded-full bg-[#1f45b5] text-xs text-white">1</span> Thứ tự theo thời gian</li>
          <li className="flex items-center gap-2 lg:gap-3"><span className="h-3.5 w-5 shrink-0 rounded border-2 border-dashed border-[#1f45b5]" /> Bấm để phóng to</li>
          <li className="hidden items-center gap-3 lg:flex"><span className="size-5 shrink-0 rounded-sm border-2 border-white bg-[#c3d2f4] ring-1 ring-[#1f45b5]/30" /> Huyện, thị xã, thành phố cũ</li>
          <li className="hidden items-center gap-3 lg:flex"><span className="size-5 shrink-0 rounded-sm bg-[#f3f8f3] ring-1 ring-[#1f45b5]/30" /> Tỉnh giáp ranh</li>
          <li className="hidden items-center gap-3 lg:flex"><span className="size-5 shrink-0 rounded-sm bg-[#a9c4ef] ring-1 ring-[#1f45b5]/30" /> Biển</li>
        </ul>
      </div>

      <VienTemThu bo="rounded-3xl" className="order-1 lg:order-2"><div ref={khungBanDo} className="relative overflow-hidden rounded-3xl" style={BIEN_NEN}>
        <svg viewBox={`0 0 ${KHUNG.rong} ${KHUNG.cao}`} className="mx-auto block max-h-[calc(100svh-15rem)] min-h-[22rem] w-full lg:max-h-[calc(100svh-17rem)] lg:min-h-[24rem] thap:max-h-[calc(100svh-15.5rem)]" role="img" aria-label="Bản đồ tỉnh Bình Định cũ và các nơi Đội đã đến">
          <defs>
            <pattern id="bd-song" width="64" height="28" patternUnits="userSpaceOnUse">
              <path d="M4 14 q14 -10 28 0 t28 0" stroke="#c7d7f5" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </pattern>
          </defs>

          <g style={{ transform: phong ? BIEN_DOI_PHONG : 'none', transition: CHUYEN }}>
            {/* Nền là biển; đất liền là các huyện thật bên dưới */}
            <rect x={-KHUNG.rong * 4} y={-KHUNG.cao} width={KHUNG.rong * 9} height={KHUNG.cao * 3} fill="#a9c4ef" />
            <rect x={-KHUNG.rong * 4} y={-KHUNG.cao} width={KHUNG.rong * 9} height={KHUNG.cao * 3} fill="url(#bd-song)" />

            {/* Khung rộng hơn bản đồ thì phần dư phía tây vẫn là đất liền */}
            <rect x={-KHUNG.rong * 4} y={-KHUNG.cao} width={KHUNG.rong * 4 + 20} height={KHUNG.cao * 3} fill="#f3f8f3" />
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
              {huyen.filter(h => h.ten !== 'TP. Quy Nhơn').map(h => {
                const [x, y] = CHO_TEN[h.ten] ?? [h.cx, h.cy];
                return (
                  <text key={h.ten} x={x} y={y} textAnchor="middle" fontWeight="800" fill={NAVY} className={`sm:uppercase thap:normal-case ${CO_TEN} ${chuDay}`}
                    style={{ paintOrder: 'stroke' }} stroke="#fff" strokeWidth="4" strokeOpacity="0.8">{h.ten}</text>
                );
              })}
              <text x={KHUNG.rong - 95} y={KHUNG.cao - 120} textAnchor="middle" className={chuTay} fontSize="30" fill={NAVY} transform={`rotate(-8 ${KHUNG.rong - 95} ${KHUNG.cao - 120})`}>Biển Đông</text>
              <text x="115" y="26" textAnchor="middle" fontWeight="700" fill={NAVY} opacity="0.7" className={`${CO_TEN} ${chuDay}`}>Quảng Ngãi</text>
              <text x="330" y={KHUNG.cao - 6} textAnchor="middle" fontWeight="700" fill={NAVY} opacity="0.7" className={`${CO_TEN} ${chuDay}`}>Phú Yên</text>
              <text x="28" y="640" textAnchor="middle" fontWeight="700" fill={NAVY} opacity="0.7" className={`${CO_TEN} ${chuDay}`} transform="rotate(-90 28 640)">Gia Lai (cũ)</text>
            </g>

            {/* Vùng Quy Nhơn: bấm để phóng to */}
            <g style={{ opacity: phong ? 0 : 1, transition: 'opacity .4s', pointerEvents: phong ? 'none' : 'auto' }} className="cursor-zoom-in"
              onClick={() => doiPhong(true)} role="button" tabIndex={phong ? -1 : 0} aria-label={`Phóng to TP. Quy Nhơn (${soQN} điểm)`}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); doiPhong(true); } }}>
              {bat && <motion.rect x={VUNG_QN.x} y={VUNG_QN.y} width={VUNG_QN.w} height={VUNG_QN.h} rx="14" fill="none" stroke="#16883f" strokeWidth="3"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }} animate={{ scale: [1, 1.12, 1], opacity: [0.8, 0, 0.8] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }} />}
              <rect x={VUNG_QN.x} y={VUNG_QN.y} width={VUNG_QN.w} height={VUNG_QN.h} rx="14" data-vung-qn="" fill="#fff" fillOpacity={dx?.trongQuyNhon && !phong ? 0.75 : 0.3} stroke={NAVY} strokeWidth="3" strokeDasharray="8 6" />
              <g transform={`translate(${VUNG_QN.x + VUNG_QN.w + 8} ${VUNG_QN.y + 34})`}>
                <rect x="0" y="-36" width="212" height="76" rx="24" fill={NAVY} />
                <text x="106" y="-6" textAnchor="middle" fontWeight="800" fill="#fff" className={`text-[27px] sm:text-[22px] thap:text-[27px] ${chuDay}`}>TP. Quy Nhơn</text>
                <text x="106" y="25" textAnchor="middle" fill="#fff" className={`text-[25px] sm:text-[20px] thap:text-[25px] ${chuDay}`}>Bấm xem {soQN} điểm</text>
              </g>
            </g>

            {/* Chữ trong vùng Quy Nhơn khi phóng to */}
            <g style={{ opacity: phong ? 1 : 0, transition: 'opacity .5s .3s' }} aria-hidden={!phong}>
              {CHU_QN.map(c => {
                const p = chieu(c.lat, c.lon);
                return <text key={c.ten} x={p.x} y={p.y} textAnchor="middle" fontWeight="800" fill={NAVY} className={`text-[7.2px] sm:text-[5.4px] thap:text-[7.2px] ${chuDay}`} style={{ paintOrder: 'stroke' }} stroke="#fff" strokeWidth={4 / K} strokeOpacity="0.7">{c.ten}</text>;
              })}
            </g>

            {/* Vùng bấm rộng hơn hình ghim cho dễ chạm; nằm dưới mọi ghim nên không che ghim bên cạnh */}
            <g aria-hidden="true">
              {diemDen.map((d, i) => {
                if (phong !== !!d.trongQuyNhon) return null;
                const p = chieu(d.lat, d.lon);
                const lech = phong ? LECH[d.so] ?? 0 : 0;
                return <rect key={d.so} transform={`translate(${p.x} ${p.y}) scale(${ty})`} x={lech - VUNG_BAM / 2} y="-76" width={VUNG_BAM} height="88" rx="14"
                  fill="transparent" className="cursor-pointer" onClick={() => bamGhim(i)} onPointerEnter={reChuot(i)} onPointerLeave={dongXem} />;
              })}
            </g>

            {/* Ghim: toàn tỉnh chỉ hiện điểm ngoài Quy Nhơn; khi phóng to thì hiện các điểm trong Quy Nhơn */}
            {diemDen.map((d, i) => {
              const p = chieu(d.lat, d.lon);
              const hien = phong ? d.trongQuyNhon : !d.trongQuyNhon;
              return (
                <g key={d.so} transform={`translate(${p.x} ${p.y})`} style={{ opacity: hien ? 1 : 0, transition: 'opacity .4s', pointerEvents: hien ? 'auto' : 'none' }}>
                  <motion.g key={`${phong}${bat}`} initial={bat ? { y: -70 / (phong ? K : 1), opacity: 0 } : false} animate={{ y: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 15, delay: (phong ? 0.55 : 0.3) + i * 0.09 }}>
                  <Ghim so={d.so} hien={hien} ten={d.ten} dangChon={i === chon} noiBat={xem?.i === i} onChon={() => bamGhim(i)} onXem={() => moXem(i)} onThoi={dongXem} chuDay={chuDay} ty={ty} lech={phong && d.trongQuyNhon ? LECH[d.so] ?? 0 : 0} />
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


        {/* Thẻ xem nhanh. Nội dung đã có ở tên ghim và danh sách nên ẩn với trình đọc màn hình */}
        {xem && dx && (
          <div aria-hidden="true" className="pointer-events-none absolute z-20 hidden animate-[rise_.18s_ease-out] rounded-sm bg-white p-2 pb-3 shadow-[0_16px_30px_-10px_rgba(15,23,42,0.45)] lg:block"
            style={{ left: xem.x, top: xem.y, width: THE.rong, height: THE.cao }}>
            <div className="aspect-[16/10] overflow-hidden bg-[#dbe4f8]">
              {dx.anh && <img key={dx.so} src={dx.anh} alt="" className="size-full object-cover" />}
            </div>
            <p className={`mt-2 px-1 text-sm font-extrabold text-[#13703a] ${chuDay}`}>Điểm {dx.so}</p>
            <p className={`line-clamp-2 px-1 text-lg leading-tight font-extrabold text-[#1f45b5] ${chuDay}`}>{dx.ten}</p>
            <p className={`mt-0.5 px-1 text-base leading-tight text-[#4a63a8] ${chuTay}`}>{dx.ngay}</p>
          </div>
        )}

        {/* Nút phóng to / thu nhỏ */}
        <button type="button" onClick={() => doiPhong(!phong)}
          className={`absolute top-[2%] ${phong ? 'left-[2%] sm:right-[2%] sm:left-auto' : 'right-[2%]'} inline-flex items-center gap-2 rounded-full bg-[#1f45b5] px-4 py-2.5 text-base font-bold text-white shadow-lg transition-colors hover:bg-[#17368f] ${chuDay}`}>
          {phong ? <><ZoomOut aria-hidden="true" size={18} /> Xem toàn tỉnh</> : <><ZoomIn aria-hidden="true" size={18} /> Phóng to Quy Nhơn</>}
        </button>

        {/* Ghi chú trên dải trắng riêng: nếu dùng chung nền biển thì đất liền trông như bị cắt ngang */}
        <div className="border-t-[3px] border-[#1f45b5] bg-white lg:flex lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-4 lg:px-4 lg:py-1">
        <p className={`mt-2 flex items-center justify-center gap-2 px-3 text-center text-base font-extrabold lg:mt-0 lg:px-0 text-[#1f45b5] sm:text-lg lg:text-base xl:text-lg ${chuDay}`}>
          <svg aria-hidden="true" viewBox="0 0 30 20" className="h-5 w-[30px] shrink-0 rounded-sm shadow-sm sm:h-6 sm:w-9"><rect width="30" height="20" fill="#da251d" /><path d="M15 4.2 L16.6 8.9 L21.5 8.9 L17.5 11.8 L19 16.5 L15 13.6 L11 16.5 L12.5 11.8 L8.5 8.9 L13.4 8.9 Z" fill="#ffcd00" /></svg>
          <span className="text-balance">Hoàng Sa, Trường Sa là của Việt Nam</span>
        </p>
        <p className={`mt-1 px-4 pb-3 text-center text-sm text-balance text-[#17368f] sm:text-right lg:mt-0 lg:p-0 ${chuTay}`}>Ranh giới tỉnh Bình Định cũ (trước 1/7/2025) · nguồn: geoBoundaries, OCHA</p>
        </div>
      </div></VienTemThu>

      {/* Điện thoại, máy tính bảng: chọn điểm bằng hàng số */}
      <nav aria-label="Chọn điểm đến" className="order-2 -mx-4 sm:-mx-6 lg:hidden">
        <ol ref={hangSo} className="relative flex gap-2 overflow-x-auto overscroll-x-contain px-4 py-2 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
          {diemDen.map((g, i) => (
            <li key={g.so} className="shrink-0">
              <button type="button" onClick={() => chonDiem(i)} aria-pressed={i === chon} aria-label={`Điểm ${g.so}: ${g.ten}`}
                className={`grid size-11 place-items-center rounded-full border-2 text-lg font-extrabold transition-colors ${chuDay} ${i === chon ? 'border-[#16883f] bg-[#16883f] text-white' : 'border-[#1f45b5]/40 bg-white text-[#1f45b5]'}`}>
                {g.so}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <aside aria-live="polite" className="relative order-3 rounded-3xl bg-white p-5 lg:hidden">
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
        <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 bg-[#c9d6f5]/90" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={hd.so} initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -36 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
            {hd.anh
              ? <div className="rounded-xl"><AnhPhongTo uuTien src={hd.anh} alt={hd.chuThichAnh ?? hd.ten} chuThich={hd.chuThichAnh} className="aspect-[16/10] w-full object-cover" /></div>
              : <div className="grid aspect-[16/10] place-items-center rounded-xl bg-[#dbe4f8] px-6 text-center text-sm text-[#1f45b5]"><span><ImageOff aria-hidden="true" className="mx-auto mb-1" />Chưa có ảnh trên web, xem ảnh trong bài viết</span></div>}
            <p className={`mt-4 text-sm font-extrabold text-[#16883f] ${chuDay}`}>Điểm {hd.so}</p>
            <h2 className={`text-3xl leading-none font-extrabold text-[#1f45b5] ${chuDay}`}>{hd.ten}</h2>
            <p className={`mt-1 text-lg text-[#4a63a8] ${chuTay}`}>{hd.ngay} · {hd.noi}{hd.ganDung ? ' *' : ''}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{hd.moTa}</p>
            <Link href={`/diemden/${hd.so}`} className={`mt-3 mr-4 inline-flex min-h-11 items-center gap-1 rounded-full bg-[#1f45b5] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#17368f] ${chuDay}`}>Xem trang điểm đến →</Link>
            {hd.baiViet && <a href={hd.baiViet} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-bold text-[#1f45b5] underline decoration-[#dbe4f8] underline-offset-4 hover:decoration-[#1f45b5]">Đọc bài trên fanpage <ArrowUpRight aria-hidden="true" size={15} /></a>}
            {hd.lenBao && (
              <a href={hd.lenBao.link} target="_blank" rel="noopener noreferrer"
                className="group mt-4 flex items-center gap-3 rounded-xl border-2 border-dashed border-[#16883f] bg-[#f3fbf5] px-3 py-2 transition-colors hover:bg-[#dff3e4]">
                <Newspaper aria-hidden="true" size={22} className="shrink-0 text-[#16883f]" />
                <span className="leading-tight">
                  <span className={`block text-sm font-extrabold text-[#13703a] ${chuDay}`}>Lên báo</span>
                  <span className={`block text-base text-[#1f45b5] ${chuTay}`}>{hd.lenBao.bao} kể lại chuyến đi · {hd.lenBao.ngay}</span>
                </span>
                <ArrowUpRight aria-hidden="true" size={16} className="ml-auto shrink-0 text-[#16883f] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
            {hd.ganDung && <p className="mt-2 text-xs text-slate-600">* Vị trí ghim chỉ đúng tới mức huyện.</p>}
          </motion.div>
        </AnimatePresence>
      </aside>

      {/* Máy tính: danh sách điểm đến 3 cột dưới bản đồ */}
      <nav aria-labelledby="tieu-de-diem-den" className="order-5 hidden lg:col-start-2 lg:block">
        <h2 id="tieu-de-diem-den" className={`text-2xl font-extrabold text-[#1f45b5] ${chuDay}`}>Các điểm đến</h2>
        <ol className="mt-3 grid grid-flow-col grid-cols-3 grid-rows-4 gap-x-8 gap-y-1">
          {diemDen.map((g, i) => (
            <li key={g.so}>
              <Link href={`/diemden/${g.so}`} onPointerEnter={reChuot(i)} onPointerLeave={dongXem} onFocus={() => moXem(i)} onBlur={dongXem}
                className={`flex min-h-11 items-center gap-3 rounded-xl px-2 py-1.5 transition-colors ${xem?.i === i ? 'bg-[#dbe4f8]' : 'hover:bg-[#dbe4f8]'}`}>
                <span className={`grid size-7 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white transition-colors ${chuDay} ${xem?.i === i ? 'bg-[#16883f]' : 'bg-[#1f45b5]'}`}>{g.so}</span>
                <span className={`text-base leading-tight font-bold text-[#1f45b5] ${chuDay}`}>{g.ten}</span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
