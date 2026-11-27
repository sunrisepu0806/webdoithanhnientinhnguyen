import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ArrowUpRight, Newspaper } from 'lucide-react';
import { AnhPhongTo, HienDan } from './ChuyenDong';
import { Doodle } from './NetVe';

// Bài báo về Đội: Báo Gia Lai số ra Thứ Tư 15.7.2026 (bản báo in).
const BAI = {
  bao: 'Báo Gia Lai',
  ngay: 'Thứ Tư, 15.7.2026',
  link: 'https://baogialai.com.vn/bao-gia-lai-so-thu-tu-ngay-15-7-2026-post592442.html',
  anhMauBao: '/hoat-dong/bao-gia-lai-15-7-2026.jpg',
};

export default function BaoChi({ chuDay, chuTay }: { chuDay: string; chuTay: string }) {
  const coAnhMauBao = existsSync(join(process.cwd(), 'public', BAI.anhMauBao));

  return (
    <section aria-labelledby="bao-chi" className="px-5 pb-20 sm:px-8">
      <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        {/* Mẩu báo cắt dán */}
        <HienDan huong="trai">
          <figure className="relative mx-auto max-w-md rotate-[-2.5deg] bg-[#f6f1e4] p-4 pb-5 text-[#2b2b2b] shadow-[0_18px_30px_-14px_rgba(31,69,181,0.45)]"
            style={{ clipPath: 'polygon(0 1%, 6% 0, 14% 1.5%, 25% 0.2%, 38% 1.2%, 52% 0, 66% 1.4%, 80% 0.3%, 92% 1.2%, 100% 0, 99.2% 25%, 100% 52%, 99.4% 78%, 100% 100%, 88% 99%, 72% 100%, 58% 98.8%, 44% 100%, 30% 99.2%, 16% 100%, 0 99%, 0.8% 74%, 0 50%, 0.6% 24%)' }}>
            <span aria-hidden="true" className="absolute -top-1 left-1/2 z-10 h-7 w-28 -translate-x-1/2 rotate-2 bg-[#c9d6f5]/90" />
            <div className="flex items-end justify-between border-b-2 border-[#2b2b2b] pb-1">
              <span className="font-serif text-xs font-bold tracking-widest uppercase">Gia Lai</span>
              <span className="font-serif text-xl font-black tracking-tight uppercase">{BAI.bao}</span>
            </div>
            <p className="mt-1 text-right font-serif text-[11px] italic">{BAI.ngay}</p>
            {coAnhMauBao
              ? <div className="mt-3"><AnhPhongTo src={BAI.anhMauBao} alt={`Bài viết về Đội trên ${BAI.bao} ${BAI.ngay}`} chuThich={`${BAI.bao} · ${BAI.ngay}`} className="w-full object-cover grayscale-[15%] sepia-[12%]" /></div>
              : <>
                <div className="mt-3"><AnhPhongTo src="/hoat-dong/m6-trao-qua.jpg" alt="Đội trao quà đến bà con tại thôn M6 trong Mùa hè xanh 2026" chuThich="Mùa hè xanh 2026 tại thôn M6, xã Bình Hiệp" className="aspect-[4/3] w-full object-cover grayscale sepia-[25%]" /></div>
                <p className="mt-2 font-serif text-[11px] leading-4 italic">Ảnh minh hoạ từ fanpage Đội: Mùa hè xanh 2026 tại thôn M6.</p>
                <div className="mt-3 columns-2 gap-4 font-serif text-[10px] leading-[14px] text-[#2b2b2b]/70" aria-hidden="true">
                  {Array.from({ length: 14 }).map((_, i) => <span key={i} className="mb-1.5 block h-[3px] rounded bg-[#2b2b2b]/25" style={{ width: `${70 + ((i * 37) % 30)}%` }} />)}
                </div>
              </>}
          </figure>
        </HienDan>

        {/* Lời dẫn */}
        <HienDan huong="phai" tre={0.15}>
          <div className="relative">
            <Doodle loai="muiten" className="-top-10 -left-14 hidden size-14 -scale-x-100 rotate-[200deg] lg:block" />
            <p className={`inline-flex items-center gap-2 rounded-full bg-[#1f45b5] px-4 py-1.5 text-base font-bold text-white ${chuDay}`}><Newspaper aria-hidden="true" size={17} /> Báo chí nói về Đội</p>
            <h2 id="bao-chi" className={`mt-4 text-4xl leading-tight font-extrabold text-[#1f45b5] sm:text-5xl ${chuDay}`} style={{ textShadow: '3px 3px 0 #dbe4f8' }}>
              Mùa hè xanh của Đội lên báo!
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-700">
              {BAI.bao} số ra {BAI.ngay} có bài viết về sinh viên tình nguyện trong chiến dịch Mùa hè xanh 2026, kèm hình ảnh thành viên Đội Thanh Niên Tình Nguyện QNU cùng thiếu nhi tại thôn M6, xã Bình Hiệp.
            </p>
            <blockquote className={`mt-5 border-l-4 border-sky-300 pl-4 text-2xl leading-snug text-[#1f45b5] ${chuTay}`}>
              “…nhận được sự yêu quý của thiếu nhi thôn M6…”
              <footer className="mt-1 text-sm text-slate-500" style={{ fontFamily: 'inherit' }}>— chú thích ảnh, {BAI.bao} {BAI.ngay}</footer>
            </blockquote>
            <a href={BAI.link} target="_blank" rel="noopener noreferrer"
              className={`mt-6 inline-flex items-center gap-2 rounded-full border-2 border-[#1f45b5] px-5 py-2.5 text-lg font-bold text-[#1f45b5] transition hover:bg-[#1f45b5] hover:text-white ${chuDay}`}>
              Xem số báo {BAI.ngay.split(', ')[1]} <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
        </HienDan>
      </div>
    </section>
  );
}
