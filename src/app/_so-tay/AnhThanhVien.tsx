'use client';

import { useEffect, useState } from 'react';

// Ảnh của chính người đang đăng nhập, lấy qua máy chủ (ảnh không công khai). Chưa có ảnh thì không hiện gì.
export function useAnhCuaToi() {
  const [anh, setAnh] = useState<string | null>(null);
  useEffect(() => {
    let bo = false;
    fetch('/api/thanh-vien/anh', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })
      .then(r => (r.ok ? r.json() : null))
      .then((kq: { anh?: unknown } | null) => { if (!bo && typeof kq?.anh === 'string' && kq.anh.startsWith('data:image/')) setAnh(kq.anh); })
      .catch(() => {});
    return () => { bo = true; };
  }, []);
  return anh;
}

export default function AnhThanhVien({ anh, ten, className }: { anh: string | null; ten: string; className: string }) {
  if (!anh) return null;
  // eslint-disable-next-line @next/next/no-img-element -- ảnh data: nhỏ, không qua bộ tối ưu ảnh
  return <img src={anh} alt={`Ảnh của ${ten}`} className={`object-cover ${className}`} />;
}
