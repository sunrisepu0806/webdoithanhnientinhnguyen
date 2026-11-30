import type { Metadata } from 'next';
import Link from 'next/link';
import { BookUser, Map } from 'lucide-react';
import KhungSoTay, { tay, td } from './_so-tay/KhungSoTay';

export const metadata: Metadata = {
  title: 'Không tìm thấy trang | Đội Thanh Niên Tình Nguyện QNU',
  description: 'Đường dẫn bị thiếu ký tự hoặc trang không còn ở địa chỉ này.',
};

export default function KhongTimThay() {
  return (
    <KhungSoTay>
      <section className="px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Đường đi dở dang tới một chiếc ghim chưa có trên bản đồ */}
          <svg viewBox="0 0 400 290" aria-hidden="true" className="mx-auto w-full max-w-sm md:max-w-none">
            <path d="M24 246 C92 268 124 214 92 176 C60 136 122 92 176 124 C232 158 214 232 280 228" fill="none" stroke="#16883f" strokeWidth="5" strokeDasharray="2 15" strokeLinecap="round" />
            <path d="M14 236 L34 256 M34 236 L14 256" stroke="#16883f" strokeWidth="7" strokeLinecap="round" />
            <ellipse cx="292" cy="236" rx="54" ry="13" fill="#dff3e4" />
            <g filter="url(#net-tay)">
              <path d="M292 232 C256 178 232 150 232 112 A60 60 0 0 1 352 112 C352 150 328 178 292 232 Z" fill="#1f45b5" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
              <circle cx="292" cy="112" r="38" fill="#fff" />
            </g>
            <text x="292" y="131" textAnchor="middle" fill="#1f45b5" fontSize="54" className={td} fontWeight="800">?</text>
          </svg>
          <div className="text-center md:text-left">
            <p className={`mx-auto w-fit -rotate-1 rounded-lg bg-[#1f45b5] px-3 py-1 text-lg font-bold text-white md:mx-0 ${td}`}>Lỗi 404</p>
            <h1 className={`mt-4 text-4xl leading-[1.15] font-extrabold text-balance text-[#1f45b5] sm:text-5xl ${td}`}>Trang này không có trên bản đồ</h1>
            <p className={`mt-4 text-xl leading-8 text-balance text-slate-600 ${tay}`}>Có thể đường dẫn bị thiếu ký tự, hoặc trang không còn ở địa chỉ này.</p>
            <div className={`mt-7 flex flex-wrap justify-center gap-3 md:justify-start ${td}`}>
              <Link href="/#bando" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1f45b5] px-6 text-lg font-bold text-white transition-colors hover:bg-[#17368f]"><Map aria-hidden="true" size={20} /> Về bản đồ</Link>
              <Link href="/#hochieu" className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[#1f45b5] bg-white px-6 text-lg font-bold text-[#1f45b5] transition-colors hover:bg-[#f4f7fd]"><BookUser aria-hidden="true" size={20} /> Mở hộ chiếu</Link>
            </div>
          </div>
        </div>
      </section>
    </KhungSoTay>
  );
}
