import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, ImageOff, MapPin, Newspaper } from 'lucide-react';
import KhungSoTay, { tay, td } from '../../_so-tay/KhungSoTay';
import { AnhPhongTo, HienDan } from '../../_so-tay/ChuyenDong';
import { ChuNhay } from '../../_so-tay/HieuUng';
import { Doodle } from '../../_so-tay/NetVe';
import { SoiChi, VienTemThu } from '../../_so-tay/TrangTri';
import BanDoNho from '../../_so-tay/BanDoNho';
import { diemDen } from '../../_so-tay/diem-den';

export function generateStaticParams() {
  return diemDen.map(d => ({ so: String(d.so) }));
}

const tim = (so: string) => diemDen.find(d => String(d.so) === so);

export async function generateMetadata({ params }: { params: Promise<{ so: string }> }): Promise<Metadata> {
  const d = tim((await params).so);
  if (!d) return {};
  return {
    title: `${d.ten} · Điểm đến #${d.so} | Đội Thanh Niên Tình Nguyện QNU`,
    description: d.moTa,
    openGraph: d.anh ? { images: [{ url: d.anh }] } : undefined,
  };
}

export default async function TrangDiemDen({ params }: { params: Promise<{ so: string }> }) {
  const d = tim((await params).so);
  if (!d) notFound();
  const truoc = diemDen.find(x => x.so === d.so - 1);
  const sau = diemDen.find(x => x.so === d.so + 1);

  return (
    <KhungSoTay>
      <div className="px-5 pt-4 pb-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Link href="/#bando" className={`inline-flex items-center gap-1.5 text-lg font-bold text-[#1f45b5] hover:underline ${td}`}>
            <ArrowLeft aria-hidden="true" size={18} /> Về bản đồ
          </Link>

          {/* Tiêu đề */}
          <HienDan className="relative mx-auto mt-4 w-fit max-w-3xl text-center">
            <Doodle loai="sao" className="-top-1 -left-14 size-11 -rotate-12" />
            <Doodle loai="sao" className="top-10 -right-14 size-9 rotate-12" />
            <p className={`text-3xl sm:text-4xl ${td}`} style={{ color: "#4a63a8" }}>Điểm đến #{d.so}</p>
            <h1 className={`mt-1 pt-2 text-5xl leading-[1.12] font-extrabold tracking-wide text-[#1f45b5] uppercase sm:text-7xl ${td}`} style={{ textShadow: '4px 4px 0 #dbe4f8' }}>
              <ChuNhay chu={d.ten} tre={0.1} />
            </h1>
          </HienDan>
        </div>
      </div>

      <SoiChi />

      <div className="px-5 pt-6 pb-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[18rem_1fr_17rem]">
          {/* Thẻ thông tin viền tem */}
          <HienDan huong="trai">
            <div className="p-2" style={{ background: 'radial-gradient(circle at 7px 7px, transparent 5px, #ffffff 5.5px) -7px -7px / 14px 14px' }}>
              <div className="border-2 border-dashed border-[#1f45b5]/30 bg-[#ffffff] p-5">
                <p className="inline-block rounded-md bg-[#1f45b5] px-3 py-1 text-xs font-bold tracking-wider text-white uppercase">Thời gian</p>
                <p className={`mt-2 flex items-center gap-2 text-xl text-[#1f45b5] ${tay}`}><CalendarDays aria-hidden="true" size={18} /> {d.ngay}</p>
                <p className="mt-5 inline-block rounded-md bg-[#1f45b5] px-3 py-1 text-xs font-bold tracking-wider text-white uppercase">Địa điểm</p>
                <p className={`mt-2 flex items-start gap-2 text-xl leading-7 text-[#1f45b5] ${tay}`}><MapPin aria-hidden="true" size={18} className="mt-1.5 shrink-0" /> {d.noi}{d.ganDung ? ' *' : ''}</p>
                {d.ganDung && <p className="mt-1 text-xs text-slate-500">* Vị trí trên bản đồ chỉ đúng tới mức huyện.</p>}
                {d.the && <>
                  <p className={`mt-6 text-lg font-extrabold tracking-wide uppercase ${td}`} style={{ color: "#4a63a8" }}>Từ khoá</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {d.the.map((t, i) => (
                      <li key={t} className={`rounded-md px-2.5 py-1 text-sm font-bold shadow-[2px_2px_0_rgba(31,69,181,0.25)] ${i % 2 ? 'bg-[#dbe4f8] text-[#1f45b5]' : 'bg-[#dbe4f8] text-[#4a63a8]'} ${['-rotate-2', 'rotate-1', '-rotate-1'][i % 3]}`}>#{t}</li>
                    ))}
                  </ul>
                </>}
              </div>
            </div>
          </HienDan>

          {/* Mô tả và ảnh */}
          <HienDan>
            <div className="relative rounded-2xl bg-[#ffffff] p-6 sm:p-8" style={{ backgroundImage: 'repeating-linear-gradient(transparent 0 31px, #e3eafa 31px 32px)', backgroundPosition: '0 14px' }}>
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
              <p className={`text-2xl leading-8 text-[#1f45b5] ${tay}`}>{d.moTa}</p>
            </div>
            <figure className="relative mt-10 rotate-[-1.5deg] rounded-sm bg-white p-3 pb-14 shadow-[0_14px_24px_-12px_rgba(31,69,181,0.45)]">
              <span aria-hidden="true" className="absolute -top-4 left-1/2 z-10 h-8 w-32 -translate-x-1/2 rotate-2 bg-[#dbe4f8]/90" />
              {d.anh
                ? <AnhPhongTo src={d.anh} alt={d.chuThichAnh ?? d.ten} chuThich={d.chuThichAnh} className="aspect-[4/3] w-full object-cover" />
                : <div className="grid aspect-[4/3] place-items-center bg-[#dbe4f8] text-sm text-[#1f45b5]/60"><span><ImageOff aria-hidden="true" className="mx-auto mb-1" />Chưa có ảnh trên web</span></div>}
              <figcaption className={`absolute inset-x-4 bottom-3 text-center text-lg text-[#1f45b5] ${tay}`}>{d.chuThichAnh ?? d.ten}</figcaption>
            </figure>
          </HienDan>

          {/* Bản đồ nhỏ và link bài viết */}
          <HienDan huong="phai" className="space-y-6">
            <p className={`mx-auto w-fit -rotate-2 rounded-xl px-5 py-2 text-xl font-extrabold text-white uppercase shadow-[3px_3px_0_#dbe4f8] ${td}`} style={{ background: "#1f45b5" }}>Trên bản đồ</p>
            <VienTemThu bo="rounded-2xl">
              <div className="overflow-hidden rounded-2xl"><BanDoNho lat={d.lat} lon={d.lon} so={d.so} chuDay={td} ban={d.trongQuyNhon ? 70 : 150} /></div>
            </VienTemThu>
            {d.baiViet && (
              <a href={d.baiViet} target="_blank" rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 rounded-full bg-[#1f45b5] px-5 py-3 text-lg font-bold text-white shadow-[4px_4px_0_#dbe4f8] transition hover:-translate-y-0.5 ${td}`}>
                Đọc bài trên fanpage <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            )}
            {d.lenBao && (
              <a href={d.lenBao.link} target="_blank" rel="noopener noreferrer"
                className="flex -rotate-1 items-center gap-3 rounded-xl border-2 border-dashed border-[#16883f] bg-white px-4 py-3 transition hover:rotate-0">
                <Newspaper aria-hidden="true" size={22} className="shrink-0 text-[#16883f]" />
                <span className="leading-tight">
                  <span className={`block text-sm font-extrabold text-[#16883f] uppercase ${td}`}>Lên báo!</span>
                  <span className={`block text-base text-[#1f45b5] ${tay}`}>{d.lenBao.bao} · {d.lenBao.ngay}</span>
                </span>
              </a>
            )}
          </HienDan>
        </div>

        {/* Điểm trước / sau */}
        <nav aria-label="Điểm đến khác" className="mx-auto mt-16 flex max-w-6xl flex-wrap items-center justify-between gap-4">
          {truoc ? (
            <Link href={`/diemden/${truoc.so}`} className={`group inline-flex items-center gap-2 text-lg font-bold text-[#1f45b5] ${td}`}>
              <ArrowLeft aria-hidden="true" size={18} className="transition group-hover:-translate-x-1" /> #{truoc.so} {truoc.ten}
            </Link>
          ) : <span />}
          {sau ? (
            <Link href={`/diemden/${sau.so}`} className={`group inline-flex items-center gap-2 text-lg font-bold text-[#1f45b5] ${td}`}>
              #{sau.so} {sau.ten} <ArrowRight aria-hidden="true" size={18} className="transition group-hover:translate-x-1" />
            </Link>
          ) : <span />}
        </nav>
      </div>
    </KhungSoTay>
  );
}
