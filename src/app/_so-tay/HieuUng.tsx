'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';

const khongDoi = () => () => {};
// true sau khi trang đã gắn lên trình duyệt; lúc dựng trên máy chủ và lúc hydrate là false
const useDaGan = () => useSyncExternalStore(khongDoi, () => true, () => false);
import { useBatHieuUng } from './CheDoHieuUng';
import { animate, motion, useInView, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';

// Chữ nảy lên lần lượt từng chữ cái (giữ nguyên từ để không ngắt giữa chừng).
export function ChuNhay({ chu, className = '', style, tre = 0 }: { chu: string; className?: string; style?: CSSProperties; tre?: number }) {
  const bat = useBatHieuUng();
  const tu = chu.split(' ');
  let dem = 0;
  return (
    <span className={className} style={style}>
      <span className="sr-only">{chu}</span>
      {tu.map((t, i) => (
        <span key={i} aria-hidden="true" className="inline-block whitespace-nowrap">
          {[...t].map((c, j) => {
            const k = dem++;
            return (
              <motion.span key={j} className="inline-block" initial={{ y: '0.6em', opacity: 0, rotate: k % 2 ? 8 : -8 }}
                whileInView={{ y: 0, opacity: 1, rotate: 0 }} viewport={{ once: true }}
                transition={bat ? { type: 'spring', stiffness: 420, damping: 14, delay: tre + k * 0.035 } : { duration: 0 }}>{c}</motion.span>
            );
          })}
          {i < tu.length - 1 && ' '}
        </span>
      ))}
    </span>
  );
}

// Đếm số tăng dần khi cuộn tới.
export function DemSo({ den, className = '' }: { den: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const thay = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const giam = !useBatHieuUng();
  const [so, setSo] = useState(0);
  useEffect(() => {
    if (!thay) return;
    const dieuKhien = animate(0, den, { duration: giam ? 0 : 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: v => setSo(Math.round(v)) });
    return () => dieuKhien.stop();
  }, [thay, den, giam]);
  return <span ref={ref} className={`tabular-nums ${className}`}>{so.toLocaleString('vi-VN')}</span>;
}

// Thanh điểm mọc ra từ trái khi cuộn tới.
export function ThanhMoc({ phanTram, className = '', tre = 0 }: { phanTram: number; className?: string; tre?: number }) {
  return (
    <motion.span className={`block h-full origin-left rounded-full ${className}`} style={{ width: phanTram + '%' }}
      initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 70, damping: 14, delay: tre }} />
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
