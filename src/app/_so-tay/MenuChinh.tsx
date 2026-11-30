'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

// Menu trên máy tính, gạch chân mục đang xem.
// Trang chủ: theo phần đang nằm giữa màn hình. Trang con: theo nhóm mà trang đó thuộc về.
export default function MenuChinh({ muc, trangChu, chuDay }: { muc: string[][]; trangChu: boolean; chuDay: string }) {
  const duongDan = usePathname();
  const [dangXem, setDangXem] = useState(muc[0][0]);

  useEffect(() => {
    if (!trangChu) return;
    const theoDoi = new IntersectionObserver(ds => {
      const o = ds.find(d => d.isIntersecting);
      if (o) setDangXem(o.target.id);
    }, { rootMargin: '-40% 0px -55% 0px' });
    muc.forEach(([id]) => {
      const o = document.getElementById(id);
      if (o) theoDoi.observe(o);
    });
    return () => theoDoi.disconnect();
  }, [muc, trangChu]);

  const hienTai = trangChu ? dangXem : duongDan.startsWith('/diemden') ? 'bando' : duongDan.startsWith('/cauchuyen') ? 'vedoi' : '';

  return (
    <nav aria-label="Menu chính" className="hidden shrink-0 gap-6 xl:flex">
      {muc.map(([id, ten]) => {
        const chon = id === hienTai;
        return (
          <a key={id} href={(trangChu ? '#' : '/#') + id} aria-current={chon ? (trangChu ? 'location' : 'true') : undefined}
            className={`relative py-2 text-base font-bold whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:bottom-0.5 after:h-[3px] after:rounded-full after:bg-[#9fe3b4] after:transition-opacity hover:text-white ${chuDay} ${chon ? 'text-white after:opacity-100' : 'text-white/85 after:opacity-0'}`}>
            {ten}
          </a>
        );
      })}
    </nav>
  );
}
