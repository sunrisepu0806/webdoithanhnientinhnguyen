import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-react';
import KhungSoTay, { tay, td } from '../_so-tay/KhungSoTay';
import { HienDan } from '../_so-tay/ChuyenDong';
import { ChuNhay } from '../_so-tay/HieuUng';
import { Doodle } from '../_so-tay/NetVe';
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
      {/* Mở đầu */}
      <section className="relative flex min-h-[70svh] flex-col items-center justify-center px-5 text-center sm:px-8">
        <Link href="/#vechungto" className={`absolute top-4 left-5 inline-flex items-center gap-1.5 text-lg font-bold text-[#1f45b5] hover:underline sm:left-8 ${td}`}>
          <ArrowLeft aria-hidden="true" size={18} /> Về trang chủ
        </Link>
        <HienDan className="relative">
          <Doodle loai="sao" className="-top-6 -left-14 size-12 -rotate-12" />
          <Doodle loai="tim" className="-right-14 bottom-2 size-11 rotate-12" />
          <p className={`text-2xl text-[#4a63a8] ${tay}`}>Đội Thanh Niên Tình Nguyện QNU kể bạn nghe…</p>
          <h1 className={`mt-1 pt-2 text-5xl leading-[1.12] font-extrabold tracking-wide text-[#1f45b5] uppercase sm:text-7xl ${td}`} style={{ textShadow: '4px 4px 0 #dbe4f8' }}>
            <ChuNhay chu="Câu chuyện của Đội" tre={0.1} />
          </h1>
          <p className={`mx-auto mt-4 max-w-xl text-xl leading-8 text-slate-600 ${tay}`}>Từ ngày đầu tiên năm 2023 đến những chuyến đi hôm nay. Cứ cuộn xuống, mỗi chương là một câu chuyện.</p>
        </HienDan>
        <span className={`mt-8 flex flex-col items-center gap-1 text-lg text-[#16883f] ${tay}`}>
          Cuộn xuống để nghe kể
          <ArrowDown aria-hidden="true" className="hieu-ung:animate-bounce" />
        </span>
      </section>

      <SoiChi />

      <div className="px-5 sm:px-8">
        <div className="mx-auto max-w-6xl 2xl:max-w-[1440px]"><CauChuyenCuon chuDay={td} chuTay={tay} /></div>
      </div>

      {/* Kết */}
      <section className="px-5 pt-6 pb-24 text-center sm:px-8">
        <HienDan className="relative mx-auto max-w-2xl rounded-3xl bg-white p-8">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
          <Doodle loai="tiaSang" className="-top-7 -right-7 size-14" />
          <p className={`text-2xl text-[#4a63a8] ${tay}`}>Chương tiếp theo đang chờ…</p>
          <h2 className={`mt-1 text-4xl font-extrabold text-[#1f45b5] uppercase ${td}`}>Viết cùng tụi mình nhé!</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/#bch" className={`rounded-full bg-[#1f45b5] px-6 py-3 text-lg font-bold text-white shadow-[4px_4px_0_#dbe4f8] transition hover:-translate-y-0.5 ${td}`}>Gặp Ban điều hành</Link>
            <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 rounded-full border-2 border-[#1f45b5] px-6 py-3 text-lg font-bold text-[#1f45b5] transition hover:-translate-y-0.5 ${td}`}>
              Theo dõi fanpage <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
        </HienDan>
      </section>
    </KhungSoTay>
  );
}
