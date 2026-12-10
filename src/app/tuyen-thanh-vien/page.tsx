import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { House } from 'lucide-react';
import { td } from '../_so-tay/KhungSoTay';
import TraCuuTuyen from './TraCuuTuyen';

export const metadata: Metadata = { title: 'Kết quả tuyển thành viên', robots: { index: false, follow: false } };

const nen: CSSProperties = {
  backgroundImage: 'linear-gradient(rgba(22,136,63,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(22,136,63,0.06) 1px, transparent 1px)',
  backgroundSize: '28px 28px',
};

// Ứng viên tra kết quả bằng MSSV và mã tra cứu trong mail. Mở cùng lúc với khu thành viên
export default function TrangTuyen() {
  if (process.env.NODE_ENV !== 'development' && process.env.NEXT_PUBLIC_MEMBER_AREA !== 'on') notFound();
  return (
    <div data-trang-mau style={nen} className="min-h-dvh bg-white text-slate-700">
      <header className="border-b-2 border-[#c9d6f5] bg-white">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8 xl:px-0">
          <div className="flex min-w-0 items-center gap-2.5">
            <img src="/logo-192.webp" alt="" className="size-10 shrink-0 rounded-full" />
            <p className={`text-lg leading-tight font-extrabold text-[#1f45b5] sm:text-xl ${td}`}>Tuyển thành viên</p>
          </div>
          <Link href="/" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline"><House aria-hidden="true" size={18} /> Trang chủ</Link>
        </div>
      </header>
      <main id="noidung" tabIndex={-1} className="px-4 py-6 outline-none sm:px-8 sm:py-10"><TraCuuTuyen chuDay={td} /></main>
    </div>
  );
}
