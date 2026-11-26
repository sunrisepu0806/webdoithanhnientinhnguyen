import type { ReactNode } from 'react';

const MUC = '#1e3a8a';

// Bộ lọc làm nét viền run nhẹ như vẽ tay. Đặt một lần trong trang.
export function BoLocNetTay() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <filter id="net-tay" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="nhieu" />
        <feDisplacementMap in="SourceGraphic" in2="nhieu" scale="3.5" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

// Khung giấy có viền mực vẽ tay. Chỉ viền bị làm run, chữ bên trong vẫn sắc nét.
export function KhungTay({ children, className = '', nen = 'bg-white/75', vien = 'border-[2.5px]', bo = 'rounded-[1.4rem]' }: { children: ReactNode; className?: string; nen?: string; vien?: string; bo?: string }) {
  return (
    <div className={`relative ${className}`}>
      <span aria-hidden="true" className={`absolute inset-0 ${bo} ${nen}`} />
      <span aria-hidden="true" className={`pointer-events-none absolute inset-0 ${bo} ${vien} border-[#1e3a8a] [filter:url(#net-tay)]`} />
      <div className="relative">{children}</div>
    </div>
  );
}

// Hình vẽ nguệch ngoạc trang trí
export function Doodle({ loai, className = '' }: { loai: 'tim' | 'sao' | 'xoan' | 'muiten' | 'tiaSang'; className?: string }) {
  const net = { fill: 'none', stroke: MUC, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg aria-hidden="true" viewBox="0 0 60 60" className={`pointer-events-none absolute [filter:url(#net-tay)] ${className}`}>
      {loai === 'tim' && <path d="M30 50 C10 36 6 22 16 15 C23 10 29 15 30 21 C31 15 37 10 44 15 C54 22 50 36 30 50 Z" {...net} fill="#93c5fd" />}
      {loai === 'sao' && <path d="M30 6 L36 23 L54 23 L40 34 L45 52 L30 41 L15 52 L20 34 L6 23 L24 23 Z" {...net} fill="#fde68a" />}
      {loai === 'xoan' && <path d="M8 40 C14 20 26 20 24 32 C22 44 36 44 38 30 C40 18 52 18 54 30" {...net} />}
      {loai === 'muiten' && <><path d="M6 44 C20 20 36 16 52 18" {...net} /><path d="M42 10 L53 18 L43 27" {...net} /></>}
      {loai === 'tiaSang' && <><path d="M30 6 V16 M30 44 V54 M6 30 H16 M44 30 H54 M13 13 L20 20 M40 40 L47 47 M47 13 L40 20 M20 40 L13 47" {...net} /></>}
    </svg>
  );
}
