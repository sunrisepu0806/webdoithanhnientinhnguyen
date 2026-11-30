'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { AnhPhongTo, HienDan } from './ChuyenDong';
import { Doodle } from './NetVe';
import { cauChuyen, type ChuongTruyen } from './cau-chuyen';
import { CanhMai } from './HoaLa';

const XANH = '#1f45b5';
const LA = '#16883f';
const giayKe = { backgroundImage: 'repeating-linear-gradient(transparent 0 31px, #dbe4f8 31px 32px)', backgroundPosition: '0 18px' };
const net = { fill: 'none', stroke: XANH, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
type F = { chuDay: string; chuTay: string };

/* ---------- Mảnh ghép dùng chung ---------- */

function Anh({ src, chu, chuTay, xoay = -1.5, bang = 'bg-[#dff3e4]/90', tiLe = 'aspect-[4/3]', className = '', nho = false }: { src: string; chu: string; chuTay: string; xoay?: number; bang?: string; tiLe?: string; className?: string; nho?: boolean }) {
  return (
    <figure className={`relative rounded-sm bg-white shadow-[0_14px_26px_-14px_rgba(31,69,181,0.5)] transition duration-300 hover:z-10 hover:rotate-0 ${nho ? 'p-2 pb-12' : 'p-2.5 pb-11'} ${className}`} style={{ rotate: `${xoay}deg` }}>
      <span aria-hidden="true" className={`absolute -top-3.5 left-1/2 z-10 h-7 w-28 -translate-x-1/2 -rotate-2 ${bang}`} />
      <AnhPhongTo src={src} alt={chu} chuThich={chu} className={`${tiLe} w-full object-cover`} />
      <figcaption className={`absolute inset-x-2 flex items-center justify-center text-center leading-tight text-[#1f45b5] ${nho ? 'bottom-1.5 h-10 text-[15px]' : 'bottom-2.5 text-lg'} ${chuTay}`}>{chu}</figcaption>
    </figure>
  );
}

function LoiKe({ c, i, chuDay, chuTay, giay = true, className = '' }: F & { c: ChuongTruyen; i: number; giay?: boolean; className?: string }) {
  return (
    <div className={`relative ${giay ? 'rounded-2xl bg-white p-6 sm:p-8' : ''} ${className}`} style={giay ? giayKe : undefined}>
      {giay && <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />}
      <p className={`relative text-sm font-bold tracking-[0.2em] text-[#16883f] uppercase ${chuDay}`}>Chương {i + 1} · {c.moc}</p>
      <h2 className={`relative mt-1 text-3xl leading-[1.2] font-extrabold text-[#1f45b5] sm:text-4xl ${chuDay}`} style={{ textShadow: '3px 3px 0 #dbe4f8' }}>{c.tieuDe}</h2>
      <p className={`relative mt-3 text-xl leading-8 text-[#1f45b5] ${chuTay}`}>{c.ke}</p>
    </div>
  );
}

function Ve({ children, className = '', viewBox, gian = false }: { children: ReactNode; className?: string; viewBox: string; gian?: boolean }) {
  return <svg aria-hidden="true" viewBox={viewBox} preserveAspectRatio={gian ? 'none' : undefined} className={`pointer-events-none overflow-visible ${className}`}>{children}</svg>;
}

/* ---------- 8 cảnh ---------- */

// 1. Mở đầu: ngày tháng viết tay khoanh tròn, ảnh tập thể lớn, tia nắng
function MoDau({ c, i, chuDay, chuTay }: F & { c: ChuongTruyen; i: number }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
      <HienDan huong="trai" className="relative">
        <Doodle loai="tiaSang" className="-top-8 -left-8 size-16" />
        <Anh src={c.anh} chu={c.chuThich} chuTay={chuTay} xoay={-2} tiLe="aspect-[16/10]" />
      </HienDan>
      <HienDan huong="phai" tre={0.15}>
        <div className="relative mb-6 w-fit">
          <p className={`relative z-10 px-6 py-3 text-5xl text-[#16883f] sm:text-6xl ${chuTay}`}>{c.moc}</p>
          <Ve gian viewBox="0 0 300 110" className="absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)] overflow-visible">
            <motion.path d="M150 8 C250 4 296 30 290 58 C284 92 200 104 140 102 C60 100 6 86 10 52 C14 20 80 6 170 10" {...net} stroke={LA} strokeWidth={3.5}
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: 'easeInOut' }} />
          </Ve>
        </div>
        <LoiKe c={c} i={i} chuDay={chuDay} chuTay={chuTay} />
      </HienDan>
    </div>
  );
}

// 2. Hành trình: con đường nét đứt từ Quy Nhơn lên M8 có chiếc xe chạy, ảnh như tấm bưu thiếp
function HanhTrinh({ c, i, chuDay, chuTay }: F & { c: ChuongTruyen; i: number }) {
  return (
    <div>
      <HienDan className="relative mx-auto max-w-4xl">
        <Ve viewBox="0 0 800 140" className="h-auto w-full">
          <motion.path d="M60 100 C200 20 300 130 420 70 C540 10 640 110 740 50" {...net} strokeDasharray="12 10" strokeWidth={3.5}
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} />
          {[[60, 100], [740, 50]].map(([x, y]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d="M0 0 C-14 -16 -14 -34 0 -38 C14 -34 14 -16 0 0 Z" fill="#dff3e4" stroke={LA} strokeWidth="3" />
              <circle cy="-24" r="5" fill={LA} />
            </g>
          ))}
        </Ve>
        <motion.div className="absolute top-[18%] left-[40%]" initial={{ x: -120, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: 'easeOut' }}>
          <Ve viewBox="0 0 90 54" className="h-10 w-16 hieu-ung:animate-[lac_1.8s_ease-in-out_infinite] sm:h-12 sm:w-20">
            <rect x="4" y="8" width="78" height="32" rx="8" fill="#fff" {...{ stroke: XANH, strokeWidth: 3 }} />
            {[14, 32, 50].map(x => <rect key={x} x={x} y="14" width="12" height="10" rx="2" fill="#dbe4f8" stroke={XANH} strokeWidth="2" />)}
            <circle cx="22" cy="42" r="7" fill="#fff" stroke={XANH} strokeWidth="3" /><circle cx="64" cy="42" r="7" fill="#fff" stroke={XANH} strokeWidth="3" />
          </Ve>
        </motion.div>
        <p className={`absolute -bottom-6 left-[2%] text-lg text-[#1f45b5] ${chuTay}`}>Quy Nhơn</p>
        <p className={`absolute -top-5 right-[1%] text-lg text-[#16883f] ${chuTay}`}>Thôn M8, Vĩnh Hoà</p>
      </HienDan>
      <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        <HienDan huong="trai"><LoiKe c={c} i={i} chuDay={chuDay} chuTay={chuTay} /></HienDan>
        <HienDan huong="phai" tre={0.15} className="relative">
          {/* Bưu thiếp: tem và dấu bưu điện */}
          <Anh src={c.anh} chu={c.chuThich} chuTay={chuTay} xoay={2} bang="bg-[#dbe4f8]/90" />
          <div className="absolute -top-7 -right-4 z-20 size-24 rotate-6 p-1.5 shadow-[0_6px_12px_-6px_rgba(0,0,0,0.35)]" style={{ background: 'radial-gradient(circle at 6px 6px, transparent 4px, #fff 4.5px) -6px -6px / 12px 12px' }}>
            <div className="flex size-full flex-col items-center justify-center border-2 border-[#16883f] bg-[#f3fbf5] text-center">
              <svg aria-hidden="true" viewBox="0 0 40 30" className="h-6 w-8"><path d="M4 26 L14 10 L20 18 L26 8 L36 26 Z" fill="#bfe6c9" stroke="#16883f" strokeWidth="2" strokeLinejoin="round" /><circle cx="30" cy="7" r="4" fill="#ffd54a" /></svg>
              <span className={`mt-0.5 text-[10px] leading-tight font-extrabold tracking-wide text-[#16883f] uppercase ${chuDay}`}>Mùa hè xanh</span>
              <span className={`text-sm leading-none font-extrabold text-[#1f45b5] ${chuDay}`}>2024</span>
            </div>
          </div>
          <Ve viewBox="0 0 120 120" className="absolute -top-8 -left-8 z-20 size-24 -rotate-12 opacity-80">
            <circle cx="60" cy="60" r="44" {...net} stroke={LA} /><circle cx="60" cy="60" r="34" {...net} stroke={LA} strokeDasharray="5 5" />
            <text x="60" y="56" textAnchor="middle" fontSize="13" fontWeight="800" fill={LA}>VĨNH HOÀ</text>
            <text x="60" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill={LA}>08.07.2024</text>
          </Ve>
        </HienDan>
      </div>
    </div>
  );
}

// 3. Biển: ảnh trong ô cửa tàu tròn, con thuyền bập bềnh, sóng chạy dưới chân
function Bien({ c, i, chuDay, chuTay }: F & { c: ChuongTruyen; i: number }) {
  return (
    <div className="relative">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
        <HienDan huong="trai" className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-square">
            <div className="absolute inset-0 overflow-hidden rounded-full border-[10px] border-[#1f45b5] shadow-[0_0_0_6px_#dbe4f8,0_18px_30px_-14px_rgba(31,69,181,0.6)]">
              <AnhPhongTo src={c.anh} alt={c.chuThich} chuThich={c.chuThich} className="size-full object-cover" />
            </div>
            {[0, 45, 90, 135, 180, 225, 270, 315].map(g => (
              <span key={g} aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ transform: `rotate(${g}deg)` }}>
                <span className="absolute top-[1px] left-1/2 size-2 -translate-x-1/2 rounded-full bg-[#dbe4f8]" />
              </span>
            ))}
          </div>
          <p className={`mt-4 text-center text-xl text-[#1f45b5] ${chuTay}`}>{c.chuThich}</p>
        </HienDan>
        <HienDan huong="phai" tre={0.15} className="relative">
          <motion.div className="absolute -top-20 right-4" animate={{ y: [0, -8, 0], rotate: [-3, 3, -3] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
            <Ve viewBox="0 0 90 70" className="h-20 w-28">
              <path d="M10 46 H80 L68 62 H22 Z" fill="#fff" {...{ stroke: XANH, strokeWidth: 3 }} />
              <path d="M44 46 V6 L72 40 Z" fill="#dff3e4" stroke={LA} strokeWidth="3" />
              <path d="M44 12 L22 40 H44" fill="#dbe4f8" stroke={XANH} strokeWidth="3" />
            </Ve>
          </motion.div>
          <LoiKe c={c} i={i} chuDay={chuDay} chuTay={chuTay} />
        </HienDan>
      </div>
      <Ve gian viewBox="0 0 1200 60" className="mt-8 h-10 w-full">
        {[0, 1].map(h => <path key={h} d={`M0 ${20 + h * 22} ` + Array(12).fill(`q50 -${16 - h * 4} 100 0`).join(' ')} {...net} stroke={h ? '#c9d6f5' : XANH} strokeWidth={3} />)}
      </Ve>
    </div>
  );
}

// 4. Đêm trăng: dây đèn lồng giăng ngang, trăng tròn, ảnh ở giữa
function DenLong({ c, i, chuDay, chuTay }: F & { c: ChuongTruyen; i: number }) {
  return (
    <div className="relative">
      <Ve viewBox="0 0 1000 170" className="mx-auto h-28 w-full max-w-5xl sm:h-36">
        <path d="M0 20 Q500 120 1000 20" {...net} strokeWidth={2.5} />
        {[110, 300, 500, 700, 890].map((x, k) => {
          const t = x / 1000;
          const y = 20 + 200 * t * (1 - t); // đúng điểm nằm trên sợi dây cong
          const mauDen = ['#ffd84d', '#ff9fb2', '#ffd84d', '#ff9fb2', '#ffd84d'][k];
          return (
            <g key={x} transform={`translate(${x} ${y})`}>
              <g className="hieu-ung:animate-[dua-dua_3s_ease-in-out_infinite]" style={{ transformBox: 'fill-box', transformOrigin: '50% 0%', animationDelay: `${k * 0.4}s` }}>
                <path d="M0 0 V12" stroke={XANH} strokeWidth="2" />
                <ellipse cy="40" rx="34" ry="30" fill={mauDen} opacity="0.25" />
                <rect x="-11" y="12" width="22" height="7" rx="2" fill={XANH} />
                <ellipse cy="38" rx="24" ry="21" fill={mauDen} stroke={XANH} strokeWidth="3" />
                <path d="M-13 20 C-20 30 -20 46 -13 56 M0 17 V59 M13 20 C20 30 20 46 13 56" fill="none" stroke={XANH} strokeWidth="1.8" opacity="0.7" />
                <ellipse cx="-8" cy="31" rx="5" ry="8" fill="#fff" opacity="0.55" />
                <rect x="-11" y="57" width="22" height="7" rx="2" fill={XANH} />
                <path d="M-5 64 V80 M0 64 V84 M5 64 V80" stroke={LA} strokeWidth="2.5" strokeLinecap="round" />
              </g>
            </g>
          );
        })}
      </Ve>
      <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <HienDan huong="trai" className="relative order-2 lg:order-1"><LoiKe c={c} i={i} chuDay={chuDay} chuTay={chuTay} /></HienDan>
        <HienDan huong="phai" tre={0.15} className="relative order-1 mx-auto w-full max-w-md lg:order-2">
          <span aria-hidden="true" className="absolute -top-10 -right-8 size-24 rounded-full bg-[#fff6cc] shadow-[0_0_40px_10px_#fff6cc] ring-[3px] ring-[#1f45b5]/30" />
          <Doodle loai="sao" className="-left-8 top-6 size-10 -rotate-12" />
          <Doodle loai="sao" className="-bottom-4 right-10 size-8 rotate-12" />
          <Anh src={c.anh} chu={c.chuThich} chuTay={chuTay} xoay={2.5} />
        </HienDan>
      </div>
    </div>
  );
}

// 5. Bão: mây giông, mưa rơi, ba tấm ảnh "trước – trong – sau"
function Bao({ c, i, chuDay, chuTay }: F & { c: ChuongTruyen; i: number }) {
  const [a2, a3] = c.anhPhu ?? [];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
      <HienDan huong="trai" className="relative pt-24">
        <div className="absolute -top-4 left-0 h-28 w-60">
          <Ve viewBox="0 0 240 120" className="absolute inset-0 h-full w-full">
            <path d="M48 66 C22 66 14 38 38 30 C40 10 72 4 86 20 C98 0 140 4 144 30 C172 24 190 50 172 66 C178 72 170 82 160 82 H52 C44 82 40 76 48 66 Z" fill="#e6ecf8" stroke={XANH} strokeWidth="3" strokeLinejoin="round" />
            <path d="M70 48 C78 40 90 40 96 46 M118 40 C126 34 138 36 142 42" {...net} strokeWidth={2} opacity="0.5" />
            <path d="M110 80 L96 100 H112 L100 120" stroke="#ffc83d" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </Ve>
          {[18, 30, 44, 58, 76].map((l, k) => (
            <motion.span key={l} aria-hidden="true" className="absolute top-[70%] h-5 w-[2.5px] rotate-12 rounded-full bg-[#1f45b5]/60" style={{ left: `${l}%` }}
              animate={{ y: [0, 34], opacity: [0.9, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: k * 0.16, ease: 'linear' }} />
          ))}
        </div>
        <LoiKe c={c} i={i} chuDay={chuDay} chuTay={chuTay} />
      </HienDan>
      <HienDan huong="phai" tre={0.15} className="relative mx-auto grid w-full max-w-xl grid-cols-2 gap-4">
        <Anh src={c.anh} chu={c.chuThich} chuTay={chuTay} xoay={-3} className="col-span-2 mx-auto w-[80%]" />
        {a2 && <Anh src={a2.src} chu={a2.chu} chuTay={chuTay} xoay={2.5} bang="bg-[#dbe4f8]/90" className="-mt-10" />}
        {a3 && <Anh src={a3.src} chu={a3.chu} chuTay={chuTay} xoay={-2} className="-mt-4" />}
        <Doodle loai="tim" className="-top-6 -right-2 size-11 rotate-12" />
      </HienDan>
    </div>
  );
}

// Hoa mai vẽ tay
function Hoa({ className }: { className: string }) {
  return <svg aria-hidden="true" viewBox="-130 -190 260 200" className={`pointer-events-none absolute h-44 w-56 overflow-visible ${className}`}><CanhMai /></svg>;
}

// 6. Cuộn phim ba khung, hoa mai vẽ tay
function CuonPhim({ c, i, chuDay, chuTay }: F & { c: ChuongTruyen; i: number }) {
  const khung = [...(c.anhPhu ?? []), { src: c.anh, chu: c.chuThich }];
  return (
    <div className="relative">
      <HienDan className="mx-auto max-w-3xl text-center"><LoiKe c={c} i={i} chuDay={chuDay} chuTay={chuTay} giay={false} /></HienDan>
      <HienDan tre={0.15} className="relative mt-32 -rotate-1">
        {/* Hai cành mai mọc lên từ sau cuộn phim */}
        <Hoa className="bottom-full left-4 translate-y-6" />
        <Hoa className="right-4 bottom-full translate-y-6 -scale-x-100" />
        <div className="relative z-10 rounded-md bg-[#17368f] px-3 py-7 shadow-[0_18px_30px_-16px_rgba(10,20,60,0.7)] sm:px-5">
          {['top-2', 'bottom-2'].map(v => <span key={v} aria-hidden="true" className={`absolute inset-x-3 ${v} h-3 bg-[repeating-linear-gradient(90deg,#fff_0_10px,transparent_10px_22px)] opacity-80`} />)}
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {khung.map(k => (
              <li key={k.src} className="relative overflow-hidden rounded-sm bg-black">
                <AnhPhongTo src={k.src} alt={k.chu} chuThich={k.chu} className="aspect-[4/3] w-full object-cover" />
                <span className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pt-6 pb-2 text-lg text-white ${chuTay}`}>{k.chu}</span>
              </li>
            ))}
          </ul>
        </div>
      </HienDan>
    </div>
  );
}

// 7. Lên báo: trang báo cắt ra, bóng đèn tỏa sáng, ảnh phụ dán bên cạnh
function BaoChi({ c, i, chuDay, chuTay }: F & { c: ChuongTruyen; i: number }) {
  const phu = c.anhPhu?.[0];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
      <HienDan huong="trai" className="relative">
        <article className="relative rotate-[-1deg] bg-[#fbfaf6] p-5 text-[#2b2b2b] shadow-[0_18px_30px_-16px_rgba(0,0,0,0.45)] sm:p-7" style={{ fontFamily: "'Times New Roman', 'Noto Serif', serif", clipPath: 'polygon(0 2%, 4% 0, 10% 1.5%, 18% 0, 30% 1%, 44% 0, 60% 1.6%, 74% 0, 88% 1.2%, 100% 0, 99% 30%, 100% 62%, 98.5% 100%, 80% 98.6%, 62% 100%, 40% 98.4%, 22% 100%, 6% 98.8%, 0 100%, 1.2% 70%, 0 40%)' }}>
          <div className="flex items-end justify-between border-b-4 border-double border-[#2b2b2b] pb-2">
            <span className="text-2xl font-black tracking-tight sm:text-3xl">BÁO GIA LAI</span>
            <span className="text-xs">Thứ Tư, 15.7.2026</span>
          </div>
          <h3 className="mt-3 text-2xl leading-tight font-black sm:text-3xl">{c.tieuDe}: Mùa hè xanh của sinh viên Quy Nhơn</h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-[1.1fr_1fr]">
            <AnhPhongTo src={c.anh} alt={c.chuThich} chuThich={c.chuThich} className="aspect-[4/3] w-full object-cover grayscale-[0.3]" />
            <p className="text-sm leading-6 sm:columns-1">{c.ke}</p>
          </div>
          <p className="mt-2 text-xs italic">Ảnh: {c.chuThich} · Trang minh họa do Đội dựng, không phải bài báo gốc.</p>
        </article>
        <span className={`absolute -top-4 left-6 rotate-[-4deg] rounded-md bg-[#16883f] px-3 py-1 text-sm font-bold tracking-wide text-white uppercase shadow ${chuDay}`}>Chương {i + 1} · {c.moc}</span>
      </HienDan>
      <HienDan huong="phai" tre={0.15} className="relative mx-auto w-full max-w-sm">
        <Ve viewBox="0 0 100 120" className="absolute -top-16 -right-2 h-24 w-20">
          <path d="M50 14 C26 14 16 34 22 52 C26 64 36 70 36 82 H64 C64 70 74 64 78 52 C84 34 74 14 50 14 Z" fill="#fff6cc" stroke={XANH} strokeWidth="3" />
          <path d="M38 90 H62 M40 98 H60 M44 106 H56" {...net} />
          {[[50, 2, 50, 8], [12, 18, 18, 24], [88, 18, 82, 24], [4, 50, 12, 50], [96, 50, 88, 50]].map(([a, b, x, y], k) => <path key={k} d={`M${a} ${b} L${x} ${y}`} stroke={LA} strokeWidth="3" strokeLinecap="round" className="hieu-ung:animate-[nhap-nhay_1.6s_ease-in-out_infinite]" />)}
        </Ve>
        <h2 className={`text-4xl leading-tight font-extrabold text-[#1f45b5] ${chuDay}`} style={{ textShadow: '3px 3px 0 #dbe4f8' }}>{c.tieuDe}</h2>
        <p className={`mt-2 text-xl leading-8 text-[#1f45b5] ${chuTay}`}>Những ngọn đèn đầu tiên sáng lên trên đường làng, và cả Đội được lên báo.</p>
        {phu && <Anh src={phu.src} chu={phu.chu} chuTay={chuTay} xoay={3} className="mt-6" />}
      </HienDan>
    </div>
  );
}

// 8. Kết: lời mời viết tiếp, ảnh xếp chồng, trang giấy để trống
function Ket({ c, i, chuDay, chuTay }: F & { c: ChuongTruyen; i: number }) {
  const phu = c.anhPhu?.[0];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
      <HienDan huong="trai" className="relative mx-auto grid w-full max-w-lg grid-cols-2 items-start gap-5">
        <Anh src={c.anh} chu={c.chuThich} chuTay={chuTay} xoay={-4} tiLe="aspect-[4/5]" />
        {phu && <Anh src={phu.src} chu={phu.chu} chuTay={chuTay} xoay={3.5} tiLe="aspect-[4/5]" bang="bg-[#dbe4f8]/90" className="mt-12" />}
        <Doodle loai="tim" className="-bottom-6 left-1/2 size-12 -rotate-12" />
        <Doodle loai="sao" className="-top-6 -right-2 size-10 rotate-12" />
      </HienDan>
      <HienDan huong="phai" tre={0.15}>
        <LoiKe c={c} i={i} chuDay={chuDay} chuTay={chuTay} />
        <div className="relative mt-5 rounded-2xl border-[2.5px] border-dashed border-[#16883f]/60 bg-white/60 p-5" style={giayKe}>
          <p className={`text-xl text-[#16883f]/80 ${chuTay}`}>Chương {i + 2}: …………………………</p>
          <p className={`text-lg text-[#1f45b5]/50 ${chuTay}`}>(trang này để dành cho bạn)</p>
        </div>
      </HienDan>
    </div>
  );
}

// Chùm ảnh dán thêm dưới mỗi cảnh: nghiêng lệch, so le cao thấp cho tự nhiên
const XOAY_CHUM = [-5, 3.5, -2.5, 4.5, -4];
const LECH_CHUM = ['mt-0', 'mt-6', 'mt-2', 'mt-8', 'mt-3'];
function ChumAnh({ anh, chuTay, phai }: { anh: { src: string; chu: string }[]; chuTay: string; phai: boolean }) {
  return (
    <ul className={`mt-10 flex flex-wrap gap-x-5 gap-y-4 ${phai ? 'justify-start lg:pl-6' : 'justify-end lg:pr-6'}`}>
      {anh.map((a, k) => (
        <li key={a.src} className={`w-[45%] sm:w-44 lg:w-48 ${LECH_CHUM[k % LECH_CHUM.length]}`}>
          <HienDan huong="len" tre={0.1 + k * 0.1}>
            <Anh src={a.src} chu={a.chu} chuTay={chuTay} xoay={XOAY_CHUM[(k + (phai ? 1 : 0)) % XOAY_CHUM.length]} tiLe="aspect-square" bang={k % 2 ? 'bg-[#dbe4f8]/90' : 'bg-[#dff3e4]/90'} nho />
          </HienDan>
        </li>
      ))}
    </ul>
  );
}

const CANH: Record<ChuongTruyen['kieu'], (p: F & { c: ChuongTruyen; i: number }) => ReactNode> = {
  'mo-dau': MoDau, 'hanh-trinh': HanhTrinh, bien: Bien, 'den-long': DenLong, bao: Bao, 'cuon-phim': CuonPhim, 'bao-chi': BaoChi, ket: Ket,
};

// Câu chuyện của Đội kể theo chiều cuộn: mỗi chương một cảnh với bố cục và hình vẽ riêng.
// Các chương so le trái – phải, sợi chỉ xanh lá uốn lượn nối các số chương và dài dần khi cuộn.
export default function CauChuyenCuon({ chuDay, chuTay }: F) {
  const khung = useRef<HTMLDivElement>(null);
  const nut = useRef<(HTMLSpanElement | null)[]>([]);
  const [duong, setDuong] = useState<{ w: number; h: number; d: string } | null>(null);
  const { scrollYProgress } = useScroll({ target: khung, offset: ['start 60%', 'end 70%'] });
  const dai = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  // Đo vị trí các số chương rồi vẽ sợi chỉ uốn lượn đi qua chúng
  useEffect(() => {
    const el = khung.current;
    if (!el) return;
    const ve = () => {
      const r = el.getBoundingClientRect();
      const diem = nut.current.filter(Boolean).map(n => {
        const b = n!.getBoundingClientRect();
        return [b.left + b.width / 2 - r.left, b.top + b.height / 2 - r.top];
      });
      if (!diem.length) return;
      let d = `M${diem[0][0]} 0 L${diem[0][0]} ${diem[0][1]}`;
      for (let k = 1; k < diem.length; k++) {
        const [x0, y0] = diem[k - 1], [x1, y1] = diem[k];
        const lech = (k % 2 ? 1 : -1) * Math.min(120, r.width * 0.12); // uốn hơi lố cho "lộn xộn" tự nhiên
        d += ` C${x0 + lech} ${y0 + (y1 - y0) * 0.45} ${x1 - lech} ${y1 - (y1 - y0) * 0.45} ${x1} ${y1}`;
      }
      const cuoi = diem[diem.length - 1];
      d += ` C${cuoi[0]} ${cuoi[1] + 120} ${r.width / 2} ${r.height - 80} ${r.width / 2} ${r.height}`;
      setDuong({ w: r.width, h: r.height, d });
    };
    const ro = new ResizeObserver(ve);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={khung} className="relative">
      {duong && (
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${duong.w} ${duong.h}`} preserveAspectRatio="none">
          <path d={duong.d} fill="none" stroke="#1f45b5" strokeOpacity="0.25" strokeWidth="3" strokeDasharray="9 9" strokeLinecap="round" />
          <motion.path d={duong.d} fill="none" stroke="#16883f" strokeWidth="4" strokeLinecap="round" style={{ pathLength: dai }} />
        </svg>
      )}
      <ol>
        {cauChuyen.map((c, i) => {
          const Canh = CANH[c.kieu];
          const phai = i % 2 === 1;
          return (
            <li key={c.moc} className={`relative flex min-h-[88svh] items-center py-16 pl-12 sm:pl-16 ${phai ? 'lg:pr-4 lg:pl-28' : 'lg:pr-28 lg:pl-4'}`}>
              <HienDan className={`absolute top-6 left-0 z-10 sm:left-1 ${phai ? 'lg:left-4' : 'lg:right-4 lg:left-auto'}`} huong="dau">
                <span ref={el => { nut.current[i] = el; }} className={`grid size-11 place-items-center rounded-full border-[3px] border-[#1f45b5] bg-white text-xl font-extrabold text-[#1f45b5] shadow-[3px_3px_0_#dbe4f8] sm:size-14 sm:text-2xl ${phai ? 'rotate-6' : '-rotate-6'} ${chuDay}`}>{i + 1}</span>
              </HienDan>
              <div className={`w-full ${phai ? 'lg:rotate-[0.6deg]' : 'lg:rotate-[-0.6deg]'}`}>
                <Canh c={c} i={i} chuDay={chuDay} chuTay={chuTay} />
                {c.thuVien && <ChumAnh anh={c.thuVien} chuTay={chuTay} phai={phai} />}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
