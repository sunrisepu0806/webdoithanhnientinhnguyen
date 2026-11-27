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

// Link cũ có dấu gạch (#ho-chieu, #ban-do…) vẫn cuộn đúng mục mới (#hochieu, #bando…)
const LINK_CU: Record<string, string> = { 'ban-do': 'bando', 'nhat-ky': 'nhatky', 've-chung-to': 'vechungto', 'ho-chieu': 'hochieu', 'bang-vang': 'bangvang' };

export function DoiLinkCu() {
  useEffect(() => {
    const doi = () => {
      const moi = LINK_CU[decodeURIComponent(location.hash.slice(1))];
      if (!moi) return;
      history.replaceState(null, '', '#' + moi);
      document.getElementById(moi)?.scrollIntoView();
    };
    doi();
    window.addEventListener('hashchange', doi);
    return () => window.removeEventListener('hashchange', doi);
  }, []);
  return null;
}
