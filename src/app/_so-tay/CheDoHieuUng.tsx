'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { Sparkles } from 'lucide-react';

// Bật/tắt hiệu ứng chuyển động. Mặc định TẮT khi vào web; người xem bấm nút để bật,
// lựa chọn được nhớ trong trình duyệt.
const KHOA = 'tntn-hieu-ung-v2';
const SU_KIEN = 'tntn-hieu-ung-doi';

function docLuaChon(): boolean {
  try { return localStorage.getItem(KHOA) === 'bat'; } catch { return false; }
}

function dangKy(capNhat: () => void) {
  window.addEventListener(SU_KIEN, capNhat);
  window.addEventListener('storage', capNhat);
  return () => { window.removeEventListener(SU_KIEN, capNhat); window.removeEventListener('storage', capNhat); };
}

export function useBatHieuUng() {
  return useSyncExternalStore(dangKy, docLuaChon, () => false);
}

function datHieuUng(bat: boolean) {
  try { localStorage.setItem(KHOA, bat ? 'bat' : 'tat'); } catch { /* bỏ qua */ }
  window.dispatchEvent(new Event(SU_KIEN));
}

// Gắn lớp .hieu-ung lên <html> để các hiệu ứng CSS (đung đưa, nhấp nháy…) chạy khi được bật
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
    <button type="button" onClick={() => datHieuUng(!bat)} aria-pressed={bat} aria-label="Hiệu ứng" title={bat ? 'Tắt hiệu ứng chuyển động' : 'Bật hiệu ứng chuyển động'}
      className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-2 py-2 sm:min-h-0 text-sm min-[360px]:px-3 sm:py-1.5 font-bold whitespace-nowrap ring-1 transition ${chuDay} ${bat ? 'bg-[#dff3e4] text-[#13703a] ring-white' : 'bg-white/10 text-white ring-white/40 hover:bg-white/20'}`}>
      <Sparkles aria-hidden="true" size={16} className={`hidden min-[400px]:block ${bat ? 'hieu-ung:animate-[nhap-nhay_2.4s_ease-in-out_infinite]' : ''}`} />
      <span className="hidden sm:inline">Hiệu ứng</span>
      <span className={`relative inline-block h-4 w-7 rounded-full transition ${bat ? 'bg-[#16883f]' : 'bg-white/35'}`}>
        <span className={`absolute top-0.5 size-3 rounded-full bg-white left-0.5 transition-transform ${bat ? 'translate-x-3' : ''}`} />
      </span>
    </button>
  );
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
      window.dispatchEvent(new HashChangeEvent('hashchange')); // để tab đúng (vd Hộ chiếu) tự mở
    };
    doi();
    window.addEventListener('hashchange', doi);
    return () => window.removeEventListener('hashchange', doi);
  }, []);
  return null;
}
