'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { Sparkles } from 'lucide-react';

// Bật/tắt hiệu ứng cho cả trang. Mặc định theo cài đặt "giảm chuyển động" của máy,
// người xem bấm nút để tự chọn; lựa chọn được nhớ trong trình duyệt.
const KHOA = 'tntn-hieu-ung';
const SU_KIEN = 'tntn-hieu-ung-doi';

function docLuaChon(): boolean {
  try {
    const luu = localStorage.getItem(KHOA);
    if (luu === 'bat') return true;
    if (luu === 'tat') return false;
  } catch { /* không đọc được bộ nhớ trình duyệt thì theo cài đặt máy */ }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function dangKy(capNhat: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', capNhat);
  window.addEventListener(SU_KIEN, capNhat);
  window.addEventListener('storage', capNhat);
  return () => { mq.removeEventListener('change', capNhat); window.removeEventListener(SU_KIEN, capNhat); window.removeEventListener('storage', capNhat); };
}

export function useBatHieuUng() {
  return useSyncExternalStore(dangKy, docLuaChon, () => true);
}

export function datHieuUng(bat: boolean) {
  try { localStorage.setItem(KHOA, bat ? 'bat' : 'tat'); } catch { /* bỏ qua */ }
  window.dispatchEvent(new Event(SU_KIEN));
}

// Gắn lớp .hieu-ung lên <html> để các hiệu ứng CSS chạy theo lựa chọn
export function DongBoLopHieuUng() {
  const bat = useBatHieuUng();
  useEffect(() => {
    document.documentElement.classList.toggle('hieu-ung', bat);
    return () => document.documentElement.classList.remove('hieu-ung');
  }, [bat]);
  return null;
}

export function NutHieuUng({ chuDay }: { chuDay: string }) {
  const bat = useBatHieuUng();
  return (
    <button type="button" onClick={() => datHieuUng(!bat)} aria-pressed={bat} title={bat ? 'Tắt hiệu ứng chuyển động' : 'Bật hiệu ứng chuyển động'}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-sm whitespace-nowrap font-bold uppercase ring-1 transition ${chuDay} ${bat ? 'bg-[#dbe4f8] text-[#17368f] ring-white' : 'bg-white/10 text-sky-100 ring-white/30 hover:bg-white/20'}`}>
      <Sparkles aria-hidden="true" size={16} className={bat ? 'hieu-ung:animate-[nhap-nhay_2.4s_ease-in-out_infinite]' : ''} />
      <span className="hidden sm:inline">Hiệu ứng</span> {bat ? 'bật' : 'tắt'}
    </button>
  );
}
