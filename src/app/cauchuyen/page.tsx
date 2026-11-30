import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-react';
import KhungSoTay, { tay, td } from '../_so-tay/KhungSoTay';
import { AnhPhongTo, HienDan } from '../_so-tay/ChuyenDong';
import { SoiChi } from '../_so-tay/TrangTri';
import CauChuyenCuon from '../_so-tay/CauChuyenCuon';
import { FANPAGE } from '../_trang-chu/noi-dung';

export const metadata: Metadata = {
  title: 'Câu chuyện của Đội | Đội Thanh Niên Tình Nguyện QNU',
  description: 'Hành trình của Đội Thanh Niên Tình Nguyện QNU từ ngày thành lập 27.04.2023 đến hôm nay, kể qua từng chương.',
  openGraph: { images: [{ url: '/hoat-dong/team.jpg' }] },
};

export default function TrangCauChuyen() {
  return (
    <KhungSoTay>
      {/* Mở đầu: lời giới thiệu bên trái, ảnh thật dán băng keo bên phải */}
      <section className="px-5 pt-4 pb-12 sm:px-8">
        <div className="mx-auto max-w-6xl 2xl:max-w-[1440px]">
          <Link href="/#vechungto" className={`inline-flex items-center gap-1.5 text-lg font-bold text-[#1f45b5] hover:underline ${td}`}>
            <ArrowLeft aria-hidden="true" size={18} /> Về trang chủ
          </Link>
          <div className="mt-8 grid items-center gap-10 lg:min-h-[60svh] lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <p className={`text-xl text-[#4a63a8] ${tay}`}>Đội Thanh Niên Tình Nguyện QNU</p>
              <h1 className={`mt-1 text-5xl leading-[1.15] font-extrabold text-balance text-[#1f45b5] sm:text-6xl ${td}`}>Câu chuyện của Đội</h1>
              <p className={`mt-4 max-w-xl text-xl leading-8 text-slate-600 ${tay}`}>Từ ngày đầu tiên năm 2023 đến những chuyến đi hôm nay. Cứ cuộn xuống, mỗi chương là một câu chuyện.</p>
              <span className={`mt-6 inline-flex items-center gap-2 text-lg text-[#13703a] ${tay}`}>
                Cuộn xuống để đọc <ArrowDown aria-hidden="true" size={20} className="hieu-ung:animate-bounce" />
              </span>
            </div>
            <figure className="relative rotate-[1.5deg] rounded-sm bg-white p-3 pb-14 shadow-[0_14px_26px_-14px_rgba(15,23,42,0.3)]">
              <span aria-hidden="true" className="absolute -top-4 left-1/2 z-10 h-8 w-32 -translate-x-1/2 -rotate-2 bg-[#dff3e4]/90" />
              <AnhPhongTo uuTien src="/cauchuyen/mo-dau.webp" alt="Đội Thanh Niên Tình Nguyện QNU cùng băng rôn Mùa hè xanh 2026 trước chữ QNU" chuThich="Mùa hè xanh 2026" className="aspect-[3/2] w-full object-cover" />
              <figcaption className={`absolute inset-x-4 bottom-3 text-center text-xl text-[#1f45b5] ${tay}`}>Mùa hè xanh 2026</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <SoiChi />

      <div className="px-5 sm:px-8">
        <div className="mx-auto max-w-6xl 2xl:max-w-[1440px]"><CauChuyenCuon chuDay={td} chuTay={tay} /></div>
      </div>

      {/* Kết */}
      <section className="px-5 pt-6 pb-24 text-center sm:px-8">
        <HienDan className="relative mx-auto max-w-2xl rounded-3xl bg-white p-8">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
          <p className={`text-2xl text-[#4a63a8] ${tay}`}>Chương tiếp theo</p>
          <h2 className={`mt-1 text-4xl font-extrabold text-[#1f45b5] ${td}`}>Viết cùng tụi mình</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/#bch" className={`rounded-full bg-[#1f45b5] px-6 py-3 text-lg font-bold text-white transition-colors hover:bg-[#17368f] ${td}`}>Gặp Ban điều hành</Link>
            <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 rounded-full border-2 border-[#1f45b5] px-6 py-3 text-lg font-bold text-[#1f45b5] transition-colors hover:bg-[#f4f7fd] ${td}`}>
              Theo dõi fanpage <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
        </HienDan>
      </section>
    </KhungSoTay>
  );
}
