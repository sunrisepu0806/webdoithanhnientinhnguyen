'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { AnhPhongTo } from './ChuyenDong';
import { useBatHieuUng } from './CheDoHieuUng';

const XANH = '#1f45b5';
const XANH_LA = '#16883f';

// Cúc áo vẽ tay
function CucAo({ x, y, mau = XANH_LA }: { x: number; y: number; mau?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="17" fill={mau} stroke={XANH} strokeWidth="3" />
      <circle r="11" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
      {[[-4, -4], [4, -4], [-4, 4], [4, 4]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="2.4" fill={XANH} />)}
    </g>
  );
}

// Sợi chỉ khâu uốn lượn tự "may" dần khi cuộn tới, hai đầu là cúc áo
export function SoiChi({ dao = false, mau = XANH_LA }: { dao?: boolean; mau?: string }) {
  const bat = useBatHieuUng();
  const d = dao
    ? 'M30 70 C220 10 360 120 560 60 C760 0 880 110 1060 50 C1180 15 1300 60 1410 40'
    : 'M30 40 C200 110 380 0 580 60 C780 120 900 10 1080 70 C1200 105 1310 40 1410 70';
  return (
    <div aria-hidden="true" className="pointer-events-none relative mx-auto -my-6 h-24 max-w-6xl px-4 sm:h-28">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-full overflow-visible">
        <motion.path key={String(bat)} d={d} fill="none" stroke={mau} strokeWidth="4" strokeLinecap="round" strokeDasharray="14 10"
          initial={{ pathLength: bat ? 0 : 1 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={bat ? { duration: 1.6, ease: 'easeInOut' } : { duration: 0 }} style={{ filter: 'url(#net-tay)' }} />
        <CucAo x={30} y={dao ? 70 : 40} />
        <CucAo x={1410} y={dao ? 40 : 70} mau="#c9d6f5" />
      </svg>
    </div>
  );
}

// Viền tem thư máy bay: sọc chéo xanh navy / hồng
export function VienTemThu({ children, className = '', bo = 'rounded-3xl' }: { children: ReactNode; className?: string; bo?: string }) {
  return (
    <div className={`p-2.5 sm:p-3 ${bo} ${className}`}
      style={{ background: `repeating-linear-gradient(-45deg, ${XANH} 0 10px, #ffffff 10px 20px)` }}>
      <div className={`bg-[#ffffff] ${bo}`}>{children}</div>
    </div>
  );
}

// Kẹp phơi đồ bằng gỗ
export function KepGo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 56" className="absolute -top-9 left-1/2 z-10 h-14 w-6 -translate-x-1/2">
      <rect x="3" y="2" width="8" height="50" rx="3" fill="#d6a46c" stroke="#7a4b1e" strokeWidth="1.5" />
      <rect x="13" y="2" width="8" height="50" rx="3" fill="#e2b47f" stroke="#7a4b1e" strokeWidth="1.5" />
      <rect x="2" y="22" width="20" height="6" rx="2" fill="#9ca3af" stroke="#4b5563" strokeWidth="1.2" />
    </svg>
  );
}

// Ảnh phơi trên dây bằng kẹp gỗ, đung đưa nhẹ
export function DayPhoi({ anh, chuTay }: { anh: { src: string; chu: string; moTa: string }[]; chuTay: string }) {
  const bat = useBatHieuUng();
  return (
    <div className="relative pt-10">
      <svg aria-hidden="true" viewBox="0 0 1000 60" preserveAspectRatio="none" className="absolute inset-x-0 top-2 h-12 w-full">
        <path d="M0 8 Q500 70 1000 8" fill="none" stroke="#7a4b1e" strokeWidth="3" strokeLinecap="round" style={{ filter: 'url(#net-tay)' }} />
      </svg>
      <ul className="relative grid grid-cols-3 gap-3 sm:gap-6">
        {anh.map((a, i) => (
          <motion.li key={a.src + bat} initial={bat ? { y: -40, opacity: 0, rotate: 0 } : { y: i === 1 ? 26 : 10, opacity: 1, rotate: [-3, 2, -2][i] }} whileInView={{ y: i === 1 ? 26 : 10, opacity: 1, rotate: [-3, 2, -2][i] }}
            viewport={{ once: true }} transition={{ type: 'spring', stiffness: 160, damping: 9, delay: 0.15 + i * 0.15 }}
            className="relative origin-top hieu-ung:animate-[dua-dua_4s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.6}s` }}>
            <KepGo />
            <figure className="rounded-sm bg-white p-2 pb-9 shadow-[0_10px_18px_-10px_rgba(15,23,42,0.3)]">
              <AnhPhongTo src={a.src} alt={a.moTa} chuThich={a.moTa} className="aspect-square w-full object-cover" />
              <figcaption className={`absolute inset-x-0 bottom-2 text-center text-base text-[#1f45b5] sm:text-lg ${chuTay}`}>{a.chu}</figcaption>
            </figure>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
