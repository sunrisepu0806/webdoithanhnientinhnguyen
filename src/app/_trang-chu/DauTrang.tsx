import { ArrowRight, Sparkles } from 'lucide-react';

export default function DauTrang({ soThanhVien, thang }: { soThanhVien: number; thang: number }) {
  const chiSo = [
    { so: '2023', nhan: 'Năm thành lập' },
    { so: '2', nhan: 'Ban chuyên môn' },
    ...(soThanhVien ? [{ so: String(soThanhVien), nhan: `Thành viên có điểm tháng ${thang}` }] : []),
  ];

  return (
    <section aria-label="Giới thiệu nhanh" className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_left,#dbeeff,transparent_55%),linear-gradient(180deg,#f5faff,#fff)] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 lg:px-10 lg:pt-16 lg:pb-20">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#126dc8 1.2px, transparent 1.2px)', backgroundSize: '26px 26px' }} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <div className="motion-safe:animate-[rise_.6s_ease-out_both] lg:col-span-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-brand-strong shadow-sm backdrop-blur">
            <Sparkles aria-hidden="true" size={14} className="text-amber-500" /> Đội Thanh niên Tình nguyện QNU
          </p>
          <h1 className="mt-6 text-[2.05rem] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-[3.4rem] xl:text-[3.75rem]">
            Kết nối sức trẻ,<br />
            <span className="bg-gradient-to-r from-brand-strong via-sky-500 to-sky-400 bg-clip-text text-transparent">lan tỏa yêu thương.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-body-ink sm:text-lg sm:leading-8">
            Nơi những sinh viên Trường Đại học Quy Nhơn cùng làm điều có ích — chuẩn bị một món quà, mang niềm vui đến các em, góp sức sau cơn bão.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#gioi-thieu" className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-brand-strong px-6 text-sm font-semibold text-white shadow-lg shadow-sky-700/25 transition hover:bg-sky-800">
              Khám phá Đội <ArrowRight aria-hidden="true" size={17} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </a>
            <a href="#tra-cuu" className="inline-flex min-h-12 items-center rounded-full border border-sky-200 bg-white px-6 text-sm font-semibold text-brand-strong shadow-sm transition hover:border-sky-300 hover:bg-sky-50">
              Tra cứu thành viên
            </a>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-sky-100 pt-6">
            {chiSo.map(({ so, nhan }) => (
              <div key={nhan} className="flex flex-col-reverse">
                <dt className="mt-0.5 text-sm text-muted-ink">{nhan}</dt>
                <dd className="text-3xl font-extrabold tabular-nums text-ink">{so}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid h-[22rem] grid-cols-5 grid-rows-2 gap-3 sm:h-[28rem] lg:col-span-6 lg:h-[34rem]">
          <figure className="relative col-span-3 row-span-2 overflow-hidden rounded-[1.75rem] shadow-xl shadow-sky-900/15 motion-safe:animate-[rise_.7s_ease-out_both]">
            <img src="/anh4.jpg" alt="Đội trong chiến dịch Mùa hè xanh 2026" className="size-full object-cover" />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/90 px-4 py-3 text-sm shadow backdrop-blur">
              <span className="block text-xs font-semibold text-sky-600">Mùa hè xanh 2026</span>
              <span className="font-bold text-ink">Thôn M6, Bình Hiệp</span>
            </figcaption>
          </figure>
          <figure style={{ animationDelay: '120ms' }} className="col-span-2 overflow-hidden rounded-[1.75rem] shadow-lg shadow-sky-900/10 motion-safe:animate-[rise_.7s_ease-out_both]">
            <img src="/anh1.jpg" alt="Thành viên Đội tại Hội thao" className="size-full object-cover" />
          </figure>
          <figure style={{ animationDelay: '220ms' }} className="col-span-2 overflow-hidden rounded-[1.75rem] shadow-lg shadow-sky-900/10 motion-safe:animate-[rise_.7s_ease-out_both]">
            <img src="/anh2.jpg" alt="Thành viên Đội nhận giấy khen" className="size-full object-cover" />
          </figure>
        </div>
      </div>
    </section>
  );
}
