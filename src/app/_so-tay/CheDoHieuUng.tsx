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

// Nút tròn chỉ có biểu tượng, cùng cỡ với nút đăng nhập và nút menu. Bật thì nền xanh lá.
export function NutHieuUng({ chuDay }: { chuDay: string }) {
  const bat = useBatHieuUng();
  return (
    <button type="button" onClick={() => datHieuUng(!bat)} aria-pressed={bat} aria-label="Hiệu ứng chuyển động" title={bat ? 'Tắt hiệu ứng chuyển động' : 'Bật hiệu ứng chuyển động'}
      className={`grid size-11 shrink-0 place-items-center rounded-full ring-1 transition sm:size-10 ${chuDay} ${bat ? 'bg-[#dff3e4] text-[#13703a] ring-white' : 'bg-white/10 text-white ring-white/25 hover:bg-white/20'}`}>
      <Sparkles aria-hidden="true" size={20} className={bat ? 'fill-current hieu-ung:animate-[nhap-nhay_2.4s_ease-in-out_infinite]' : ''} />
    </button>
  );
}

// Link cũ có dấu gạch (#ho-chieu, #ban-do…) vẫn cuộn đúng mục mới (#hochieu, #bando…)
const LINK_CU: Record<string, string> = { 'ban-do': 'bando', 'nhat-ky': 'nhatky', 've-chung-to': 'vechungto', 'bang-vang': 'bangvang' };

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
