import type { CSSProperties, ReactNode } from 'react';

// Khối "đất sét 3D": nền chuyển sắc, vệt sáng phía trên, bóng màu phía dưới.
export function Clay({ children, mau, className = '', style, tron = false }: { children?: ReactNode; mau: string; className?: string; style?: CSSProperties; tron?: boolean }) {
  return (
    <span aria-hidden="true" style={style}
      className={`relative grid place-items-center overflow-hidden bg-gradient-to-br text-white shadow-[0_14px_26px_-10px_rgba(67,56,202,0.55),inset_0_-6px_12px_rgba(0,0,0,0.12),inset_0_4px_8px_rgba(255,255,255,0.55)] ${tron ? 'rounded-full' : 'rounded-[28%]'} ${mau} ${className}`}>
      <span className="absolute inset-x-[14%] top-[6%] h-[38%] rounded-full bg-gradient-to-b from-white/70 to-white/0" />
      <span className="relative drop-shadow-[0_2px_2px_rgba(0,0,0,0.18)]">{children}</span>
    </span>
  );
}

// Viên tròn bóng như giọt nước / ngọc trai.
export function Ngoc({ className }: { className: string }) {
  return <span aria-hidden="true" className={`pointer-events-none absolute rounded-full bg-[radial-gradient(circle_at_32%_28%,#fff_0%,#fff_18%,#eef1ff_45%,#c9d2ff_100%)] shadow-[0_16px_30px_-12px_rgba(99,102,241,0.55)] ${className}`} />;
}

// Mặt cười vàng bóng kiểu emoji 3D.
export function MatCuoi({ className, tim = false }: { className: string; tim?: boolean }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute grid place-items-center rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff6b0_0%,#ffd84d_35%,#f7a90c_100%)] shadow-[0_18px_30px_-10px_rgba(234,140,0,0.6)] ${className}`}>
      <svg viewBox="0 0 40 40" className="size-[62%]">
        {tim ? <>
          <path d="M11 13c2-3 6-2 6 1 0 3-6 6-6 6s-6-3-6-6c0-3 4-4 6-1z" fill="#ef4444" />
          <path d="M29 13c2-3 6-2 6 1 0 3-6 6-6 6s-6-3-6-6c0-3 4-4 6-1z" fill="#ef4444" />
        </> : <>
          <path d="M9 15c2-3 6-3 8 0" stroke="#7a3e00" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M23 15c2-3 6-3 8 0" stroke="#7a3e00" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </>}
        <path d="M10 23c3 8 17 8 20 0z" fill="#7a3e00" />
        <path d="M14 27c3 2 9 2 12 0" stroke="#ff8fa3" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </span>
  );
}

// Minh hoạ ghép từ các "màn hình" nghiêng, giống ảnh mẫu.
export function ManHinh({ kieu }: { kieu: 0 | 1 | 2 }) {
  if (kieu === 0) return (
    <span aria-hidden="true" className="relative block h-24 w-32 shrink-0">
      <span className="absolute top-2 left-2 h-16 w-24 -rotate-6 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 shadow-lg" />
      <span className="absolute top-5 left-6 h-12 w-20 rotate-3 rounded-lg bg-white/90 p-1.5 shadow-md"><span className="block h-2 w-10 rounded bg-indigo-200" /><span className="mt-1 block h-2 w-14 rounded bg-sky-200" /><span className="mt-1 block h-4 w-8 rounded bg-amber-300" /></span>
      <span className="absolute -top-1 right-1 size-8 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#fbbf24_55%,#f59e0b)] shadow" />
      <span className="absolute bottom-0 left-0 h-8 w-10 rounded-lg bg-gradient-to-br from-amber-300 to-rose-300 shadow-md" />
    </span>
  );
  if (kieu === 1) return (
    <span aria-hidden="true" className="relative block h-24 w-32 shrink-0">
      <span className="absolute top-3 left-1 h-16 w-24 rotate-3 rounded-xl bg-gradient-to-br from-rose-300 to-pink-500 shadow-lg" />
      <span className="absolute top-7 left-5 h-6 w-16 rounded-full bg-white/90 shadow"><span className="absolute top-1.5 left-2 size-3 rounded-full border-2 border-slate-700" /></span>
      <span className="absolute top-0 right-2 h-10 w-14 -rotate-6 rounded-lg bg-white shadow-md"><span className="absolute bottom-2 left-2 h-4 w-8 bg-[linear-gradient(135deg,transparent_45%,#f87171_45%,#f87171_55%,transparent_55%)]" /></span>
      <span className="absolute right-3 bottom-0 size-10 rounded-full bg-[conic-gradient(#6366f1_0_40%,#f59e0b_40%_70%,#38bdf8_70%)] shadow-md ring-4 ring-white" />
    </span>
  );
  return (
    <span aria-hidden="true" className="relative block h-24 w-32 shrink-0">
      <span className="absolute top-1 left-0 h-9 w-24 rounded-xl bg-gradient-to-r from-sky-200 to-indigo-200 shadow-md"><span className="absolute top-2.5 left-2.5 size-4 rounded-full bg-indigo-400" /><span className="absolute top-3.5 left-9 h-2 w-10 rounded bg-white" /></span>
      <span className="absolute top-11 left-0 h-9 w-24 rounded-xl bg-gradient-to-r from-teal-100 to-sky-200 shadow-md"><span className="absolute top-2.5 left-2.5 size-4 rounded-full border-2 border-indigo-400" /><span className="absolute top-3.5 left-9 h-2 w-8 rounded bg-white" /></span>
      <span className="absolute bottom-0 left-0 h-3 w-24 rounded-full bg-gradient-to-r from-amber-300 to-amber-200" />
      <span className="absolute -top-1 right-1 grid size-9 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fecaca,#f87171)] text-white shadow-md">✓</span>
    </span>
  );
}
