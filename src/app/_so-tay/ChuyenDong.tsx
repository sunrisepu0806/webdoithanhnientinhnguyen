'use client';

import { useEffect, useId, useState, useSyncExternalStore, type ReactNode } from 'react';

const khongDangKy = () => () => {};
import { AnimatePresence, MotionConfig, motion, type TargetAndTransition } from 'framer-motion';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { DoiLinkCu, DongBoLopHieuUng, useBatHieuUng } from './CheDoHieuUng';

// Bọc cả trang: bật/tắt chuyển động theo nút "Hiệu ứng" (mặc định theo cài đặt máy).
export function KhungChuyenDong({ children }: { children: ReactNode }) {
  const bat = useBatHieuUng();
  return <MotionConfig reducedMotion={bat ? 'never' : 'always'}><DongBoLopHieuUng /><DoiLinkCu />{children}</MotionConfig>;
}

type Huong = 'len' | 'trai' | 'phai' | 'dau';
const batDau: Record<Huong, TargetAndTransition> = {
  len: { opacity: 0, y: 48 },
  trai: { opacity: 0, x: -70, rotate: -2 },
  phai: { opacity: 0, x: 70, rotate: 2 },
  dau: { opacity: 0, scale: 1.6, rotate: -12 },
};

// Hiện dần khi cuộn tới: trượt lên, trượt từ trái/phải, hoặc "đóng dấu".
export function HienDan({ children, huong = 'len', tre = 0, className = '' }: { children: ReactNode; huong?: Huong; tre?: number; className?: string }) {
  const bat = useBatHieuUng();
  return (
    <motion.div className={className} initial={batDau[huong]} whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={!bat ? { duration: 0 } : huong === 'dau'
        ? { type: 'spring', stiffness: 320, damping: 18, delay: tre }
        : { type: 'spring', stiffness: 90, damping: 18, mass: 0.9, delay: tre }}>
      {children}
    </motion.div>
  );
}

// Ảnh bấm vào thì phóng to từ đúng vị trí, bấm ra ngoài hoặc Esc để thu lại.
export function AnhPhongTo({ src, alt, className = '', chuThich }: { src: string; alt: string; className?: string; chuThich?: string }) {
  const id = useId();
  const [mo, setMo] = useState(false);
  const daGan = useSyncExternalStore(khongDangKy, () => true, () => false);

  useEffect(() => {
    if (!mo) return;
    const dong = (e: KeyboardEvent) => { if (e.key === 'Escape') setMo(false); };
    const cuon = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', dong);
    return () => { window.removeEventListener('keydown', dong); document.body.style.overflow = cuon; };
  }, [mo]);

  return (
    <>
      <button type="button" onClick={() => setMo(true)} aria-label={`Phóng to ảnh: ${alt}`} className="group block w-full cursor-zoom-in overflow-hidden rounded-[inherit]">
        <motion.img layoutId={id} src={src} alt={alt} className={`transition-[filter] duration-300 group-hover:brightness-105 ${className}`}
          style={{ borderRadius: 'inherit' }} />
      </button>
      {daGan && createPortal(<AnimatePresence>
        {mo && (
          <motion.div key="nen" role="dialog" aria-modal="true" aria-label={alt}
            className="fixed inset-0 z-[100] flex cursor-zoom-out flex-col items-center justify-center gap-4 bg-[#0b1a3f]/80 p-4 backdrop-blur-sm sm:p-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMo(false)}>
            <motion.img layoutId={id} src={src} alt={alt}
              className="max-h-[80vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl ring-4 ring-white"
              transition={{ type: 'spring', stiffness: 220, damping: 26 }} />
            {chuThich && (
              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }} exit={{ opacity: 0 }}
                className="rounded-full bg-white px-5 py-2 text-sm font-bold text-[#1f45b5]">{chuThich}</motion.p>
            )}
            <button type="button" aria-label="Đóng ảnh" onClick={() => setMo(false)}
              className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white text-[#1f45b5] shadow-lg transition hover:rotate-90">
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </>
  );
}
