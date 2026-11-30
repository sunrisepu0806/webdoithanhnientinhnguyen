import type { KeyboardEvent } from 'react';

// Phím ←/→/Home/End cho hàng tab: trả về vị trí tab mới và chuyển con trỏ bàn phím tới tab đó.
export function tabTheoPhim(e: KeyboardEvent<HTMLElement>, i: number, tong: number): number | null {
  const moi = e.key === 'ArrowRight' ? (i + 1) % tong
    : e.key === 'ArrowLeft' ? (i - 1 + tong) % tong
    : e.key === 'Home' ? 0
    : e.key === 'End' ? tong - 1
    : null;
  if (moi === null) return null;
  e.preventDefault();
  e.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]')[moi]?.focus();
  return moi;
}
