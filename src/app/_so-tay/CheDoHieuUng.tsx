'use client';

import { useEffect } from 'react';

// Hiệu ứng luôn bật cho mọi người xem (không còn nút bật/tắt).
export function useBatHieuUng() {
  return true;
}

// Gắn lớp .hieu-ung lên <html> để các hiệu ứng CSS (đung đưa, nhấp nháy…) chạy
export function DongBoLopHieuUng() {
  useEffect(() => {
    document.documentElement.classList.add('hieu-ung');
    return () => document.documentElement.classList.remove('hieu-ung');
  }, []);
  return null;
}
