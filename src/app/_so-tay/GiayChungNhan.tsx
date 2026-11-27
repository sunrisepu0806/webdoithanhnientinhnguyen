import { ArrowUpRight, Award } from 'lucide-react';
import { HienDan } from './ChuyenDong';
import { Doodle } from './NetVe';

// Tra cứu giấy chứng nhận dùng trang riêng của Đội.
export const TRANG_GCN = 'https://dtntnqnugcn.vercel.app/';

export default function GiayChungNhan({ chuDay, chuTay }: { chuDay: string; chuTay: string }) {
  return (
    <section id="gcn" aria-labelledby="gcn-tieu-de" className="scroll-mt-24 px-5 pb-20 sm:px-8">
      <HienDan className="mx-auto max-w-4xl">
        <div className="relative rotate-[-0.6deg] rounded-sm bg-[#ffffff] p-3 shadow-[0_18px_30px_-16px_rgba(31,69,181,0.45)] sm:p-4">
          <Doodle loai="tiaSang" className="-top-7 -left-7 size-14" />
          {/* Viền đôi như giấy chứng nhận */}
          <div className="relative rounded-sm border-[3px] border-double border-[#1f45b5]/70 px-6 py-8 text-center sm:px-12 sm:py-10"
            style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(191,219,254,0.45), transparent 60%)' }}>
            <span aria-hidden="true" className="absolute top-3 left-3 size-6 border-t-2 border-l-2 border-[#1f45b5]/50" />
            <span aria-hidden="true" className="absolute top-3 right-3 size-6 border-t-2 border-r-2 border-[#1f45b5]/50" />
            <span aria-hidden="true" className="absolute bottom-3 left-3 size-6 border-b-2 border-l-2 border-[#1f45b5]/50" />
            <span aria-hidden="true" className="absolute right-3 bottom-3 size-6 border-r-2 border-b-2 border-[#1f45b5]/50" />

            <p className={`text-sm font-bold tracking-[0.3em] text-[#1f45b5]/75 uppercase ${chuDay}`}>Đội Thanh Niên Tình Nguyện QNU</p>
            <h2 id="gcn-tieu-de" className={`mt-2 text-4xl leading-none font-extrabold text-[#1f45b5] uppercase sm:text-5xl ${chuDay}`} style={{ textShadow: '3px 3px 0 #dbe4f8' }}>
              Giấy chứng nhận
            </h2>
            <p className={`mx-auto mt-4 max-w-xl text-xl leading-8 text-slate-600 ${chuTay}`}>
              Đã tham gia một hoạt động của Đội? Chọn hoạt động, nhập mã sinh viên là xem và tải được giấy chứng nhận của bạn (PDF hoặc ảnh PNG).
            </p>
            <a href={TRANG_GCN} target="_blank" rel="noopener noreferrer"
              className={`mt-7 inline-flex items-center gap-2 rounded-full bg-[#1f45b5] px-7 py-3 text-xl font-bold text-white shadow-[4px_5px_0_#dbe4f8] transition hover:-translate-y-0.5 hover:bg-[#17368f] ${chuDay}`}>
              Tra cứu giấy chứng nhận <ArrowUpRight aria-hidden="true" size={20} />
            </a>
            <p className="mt-3 text-xs text-slate-400">Mở trang dtntnqnugcn.vercel.app · giữ nguyên số 0 ở đầu mã sinh viên nếu có</p>

            {/* Con dấu đỏ */}
            <span aria-hidden="true" className="absolute -right-3 -bottom-6 hidden size-28 rotate-[-14deg] place-items-center rounded-full border-[3px] border-[#1f45b5]/80 text-[#1f45b5]/90 sm:grid">
              <span className="absolute inset-1.5 rounded-full border border-dashed border-[#1f45b5]/70" />
              <span className="text-center leading-tight">
                <Award className="mx-auto" size={24} />
                <span className={`block text-xs font-extrabold tracking-wider uppercase ${chuDay}`}>Chứng nhận</span>
                <span className="block px-3 text-[7px] leading-tight font-bold">Đội Thanh Niên Tình Nguyện QNU</span>
              </span>
            </span>
          </div>
        </div>
      </HienDan>
    </section>
  );
}
