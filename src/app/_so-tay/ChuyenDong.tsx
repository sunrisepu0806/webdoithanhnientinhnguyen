'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { DoiLinkCu, DongBoLopHieuUng, useBatHieuUng } from './CheDoHieuUng';

const khongDangKy = () => () => {};

// Bọc cả trang: bật/tắt chuyển động theo nút "Hiệu ứng" (mặc định theo cài đặt máy).
export function KhungChuyenDong({ children }: { children: ReactNode }) {
  const bat = useBatHieuUng();
  return <MotionConfig reducedMotion={bat ? 'never' : 'always'}><DongBoLopHieuUng /><DoiLinkCu />{children}</MotionConfig>;
}


// Hiện dần khi cuộn tới: nhô nhẹ từ dưới lên (kiểu ở globals.css, [data-cho]).
// Mặc định nội dung luôn hiện. Chỉ khi bật hiệu ứng, phần còn nằm dưới màn hình mới được ẩn tạm để chờ cuộn tới.
export function HienDan({ children, tre = 0, className = '' }: { children: ReactNode; tre?: number; className?: string }) {
  const bat = useBatHieuUng();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = ref.current;
    if (!bat || !o || o.getBoundingClientRect().top < window.innerHeight) return;
    o.setAttribute('data-cho', '');
    const theoDoi = new IntersectionObserver(([muc]) => {
      if (!muc.isIntersecting) return;
      o.removeAttribute('data-cho');
      theoDoi.disconnect();
    }, { rootMargin: '0px 0px -12% 0px' });
    theoDoi.observe(o);
    return () => { theoDoi.disconnect(); o.removeAttribute('data-cho'); };
  }, [bat]);

  return <div ref={ref} className={`hien-dan ${className}`} style={{ '--tre': `${tre}s` } as CSSProperties}>{children}</div>;
}

// Ảnh bấm vào thì phóng to từ đúng vị trí, bấm ra ngoài hoặc Esc để thu lại.
// Ảnh tải dần khi cuộn gần tới; ảnh nằm ngay đầu trang thì đặt uuTien.
export function AnhPhongTo({ src, alt, className = '', chuThich, uuTien = false }: { src: string; alt: string; className?: string; chuThich?: string; uuTien?: boolean }) {
  const id = useId();
  const [mo, setMo] = useState(false);
  const nutMo = useRef<HTMLButtonElement>(null);
  const nutDong = useRef<HTMLButtonElement>(null);
  const daGan = useSyncExternalStore(khongDangKy, () => true, () => false);

  useEffect(() => {
    if (!mo) return;
    const quayVe = nutMo.current;
    // Trong khung ảnh chỉ có nút Đóng nên Tab luôn giữ ở nút đó
    const phim = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMo(false);
      if (e.key === 'Tab') { e.preventDefault(); nutDong.current?.focus(); }
    };
    const cuon = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    nutDong.current?.focus({ preventScroll: true });
    window.addEventListener('keydown', phim, true);
    return () => {
      window.removeEventListener('keydown', phim, true);
      document.body.style.overflow = cuon;
      quayVe?.focus({ preventScroll: true });
    };
  }, [mo]);

  return (
    <>
      <button ref={nutMo} type="button" onClick={() => setMo(true)} aria-label={`Phóng to ảnh: ${alt}`} className="group block w-full cursor-zoom-in overflow-hidden rounded-[inherit]">
        <motion.img layoutId={id} loading={uuTien ? undefined : 'lazy'} decoding="async" src={src} alt={alt} className={`transition-[filter] duration-300 group-hover:brightness-105 ${className}`}
          style={{ borderRadius: 'inherit' }} />
      </button>
      {daGan && createPortal(<AnimatePresence>
        {mo && (
          <motion.div key="nen" role="dialog" aria-modal="true" aria-label={alt}
            className="fixed inset-0 z-[100] flex cursor-zoom-out flex-col items-center justify-center gap-4 bg-[#0b1a3f]/80 p-4 backdrop-blur-sm sm:p-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMo(false)} onKeyDown={e => e.stopPropagation()}>
            <motion.img layoutId={id} src={src} alt={alt}
              className="max-h-[80vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl ring-4 ring-white"
              transition={{ type: 'spring', stiffness: 220, damping: 26 }} />
            {chuThich && (
              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }} exit={{ opacity: 0 }}
                className="rounded-full bg-white px-5 py-2 text-sm font-bold text-[#1f45b5]">{chuThich}</motion.p>
            )}
            <button ref={nutDong} type="button" aria-label="Đóng ảnh" onClick={() => setMo(false)}
              className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white text-[#1f45b5] shadow-lg transition-colors hover:bg-[#dbe4f8]">
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </>
  );
}
