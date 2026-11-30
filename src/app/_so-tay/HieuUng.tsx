'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';

const khongDoi = () => () => {};
// true sau khi trang đã gắn lên trình duyệt; lúc dựng trên máy chủ và lúc hydrate là false
const useDaGan = () => useSyncExternalStore(khongDoi, () => true, () => false);
import { useBatHieuUng } from './CheDoHieuUng';
import { animate, motion, useInView, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';

// Đếm số tăng dần khi cuộn tới.
export function DemSo({ den, className = '' }: { den: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const thay = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const giam = !useBatHieuUng();
  const [so, setSo] = useState(den);
  useEffect(() => {
    if (!thay || giam) return;
    const dieuKhien = animate(0, den, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: v => setSo(Math.round(v)) });
    return () => dieuKhien.stop();
  }, [thay, den, giam]);
  return <span ref={ref} className={`tabular-nums ${className}`}>{(giam ? den : so).toLocaleString('vi-VN')}</span>;
}

// Thanh điểm mọc ra từ trái khi cuộn tới.
export function ThanhMoc({ phanTram, className = '', tre = 0 }: { phanTram: number; className?: string; tre?: number }) {
  const bat = useBatHieuUng();
  return (
    <motion.span key={String(bat)} className={`block h-full origin-left rounded-full ${className}`} style={{ width: phanTram + '%' }}
      initial={{ scaleX: bat ? 0 : 1 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: tre }} />
  );
}

// Trôi nhẹ theo cuộn trang (parallax).
export function TroiTheoCuon({ children, doTroi = 40, className = '' }: { children: ReactNode; doTroi?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const giam = !useBatHieuUng();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const daGan = useDaGan();
  const y = useTransform(scrollYProgress, [0, 1], [doTroi, -doTroi]);
  return <motion.div ref={ref} style={{ y: daGan && giam ? 0 : y }} className={className}>{children}</motion.div>;
}

// Thanh trên cùng: ẩn khi cuộn xuống, hiện khi cuộn lên; kèm thanh tiến độ cuộn.
export function ThanhTrenCung({ children }: { children: ReactNode }) {
  const { scrollY, scrollYProgress } = useScroll();
  const [an, setAn] = useState(false);
  const tienDo = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
  useMotionValueEvent(scrollY, 'change', v => {
    const truoc = scrollY.getPrevious() ?? 0;
    setAn(v > truoc && v > 160);
  });
  return (
    <motion.header className="sticky top-0 z-50" animate={{ y: an ? '-110%' : '0%' }} transition={{ type: 'spring', stiffness: 260, damping: 30 }}>
      {children}
      <motion.span aria-hidden="true" className="absolute top-16 left-0 h-1 w-full origin-left bg-gradient-to-r from-[#dbe4f8] via-[#6f8fe0] to-[#1f45b5]" style={{ scaleX: tienDo }} />
    </motion.header>
  );
}
