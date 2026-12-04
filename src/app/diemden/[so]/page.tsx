import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ImageOff, MapPin, Newspaper } from 'lucide-react';
import KhungSoTay, { tay, td } from '../../_so-tay/KhungSoTay';
import { AnhPhongTo } from '../../_so-tay/ChuyenDong';
import { Doodle } from '../../_so-tay/NetVe';
import { ChiDoc, ChiNgang } from '../../_so-tay/SoiChiTrang';
import { KepGo, VienTemThu } from '../../_so-tay/TrangTri';
import { FANPAGE } from '../../_trang-chu/noi-dung';
import BanDoNho from '../../_so-tay/BanDoNho';
import { chuyenDi } from '../../_so-tay/chuyen-di';
import { diemDen as coSan } from '../../_so-tay/diem-den';
import { taiDiemDen } from '@/lib/ban-do';

// 11 điểm có sẵn dựng sẵn; điểm mới thêm ở trang quản trị được dựng khi có người mở và làm mới sau 5 phút
export const revalidate = 300;
export function generateStaticParams() {
  return coSan.map(d => ({ so: String(d.so) }));
}

const tim = async (so: string) => (await taiDiemDen()).find(d => String(d.so) === so);

export async function generateMetadata({ params }: { params: Promise<{ so: string }> }): Promise<Metadata> {
  const d = await tim((await params).so);
  if (!d) return { title: 'Không tìm thấy trang | Đội Thanh Niên Tình Nguyện QNU' };
  return {
    title: `${d.ten} · Điểm đến #${d.so} | Đội Thanh Niên Tình Nguyện QNU`,
    description: d.moTa,
    openGraph: d.anh ? { images: [{ url: d.anh }] } : undefined,
  };
}

export default async function TrangDiemDen({ params }: { params: Promise<{ so: string }> }) {
  const [diemDen, { so }] = await Promise.all([taiDiemDen(), params]);
  const i = diemDen.findIndex(x => String(x.so) === so);
  if (i < 0) notFound();
  const d = diemDen[i];
  const truoc = diemDen[i - 1];
  const sau = diemDen[i + 1];
  // Có nhiều ảnh: ảnh chính vào khung tròn, ảnh còn lại kẹp thành cụm. Chỉ có một ảnh: kẹp ảnh đó thật lớn, không lặp lại.
  const coCum = !!d.anh && !!d.anhThem?.length;
  const cumAnh = coCum ? d.anhThem!.map((src, i) => ({ src, alt: `${d.ten}, ảnh ${i + 2}` })) : d.anh ? [{ src: d.anh, alt: d.chuThichAnh ?? d.ten }] : [];
  const rongAnh = cumAnh.length === 1 ? 'w-full max-w-md' : cumAnh.length === 2 ? 'w-[44%]' : 'w-[44%] sm:w-[29%]';
  const cd = chuyenDi[d.so];
  const nhan = `rounded-lg bg-[#1f45b5] px-4 py-1.5 font-extrabold text-white ${td}`;

  return (
    <KhungSoTay>
      <div className="px-5 pt-4 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl 2xl:max-w-7xl">
          <Link href="/#bando" className={`inline-flex items-center gap-1.5 text-lg font-bold text-[#1f45b5] hover:underline ${td}`}>
            <ArrowLeft aria-hidden="true" size={18} /> Về bản đồ
          </Link>

          {/* Tiêu đề giữa hai ngôi sao */}
          <div className="mx-auto mt-2 w-fit max-w-3xl text-center">
            <p className={`text-2xl text-[#4a63a8] sm:text-3xl ${td}`}>Điểm đến #{d.so}</p>
            <div className="relative mt-1 sm:px-20">
              <Doodle loai="sao" className="top-1/2 left-0 hidden size-14 -translate-y-1/2 -rotate-12 sm:block" />
              <h1 className={`text-4xl leading-[1.15] font-extrabold text-balance text-[#1f45b5] sm:text-5xl ${td}`}>{d.ten}</h1>
              <Doodle loai="sao" className="top-1/2 right-0 hidden size-14 -translate-y-1/2 rotate-12 sm:block" />
            </div>
          </div>

          <ChiNgang />

          {/* Hàng 1: ảnh tròn · nơi chốn · lời kể · con tem */}
          <div className={`relative grid items-start gap-8 py-4 sm:grid-cols-2 lg:px-4 ${coCum ? 'xl:grid-cols-[13rem_13rem_1fr_14rem]' : 'lg:grid-cols-[15rem_1fr_15rem]'}`}>
            <ChiDoc ben="phai" />
            {coCum && (
              <div className="relative mx-auto w-52 pb-5">
                <div className="aspect-square overflow-hidden rounded-full border-4 border-white shadow-[0_14px_26px_-14px_rgba(15,23,42,0.35)] ring-2 ring-[#1f45b5]">
                  <AnhPhongTo uuTien src={d.anh!} alt={d.chuThichAnh ?? d.ten} chuThich={d.chuThichAnh} className="aspect-square w-full object-cover" />
                </div>
                <p className={`absolute bottom-0 left-1/2 w-max -translate-x-1/2 -rotate-3 ${nhan}`}>{d.ngay}</p>
              </div>
            )}

            <div>
              {!coCum && <p className={`mb-4 w-fit -rotate-2 ${nhan}`}>{d.ngay}</p>}
              <h2 className={`text-xl font-extrabold text-[#1f45b5] ${td}`}>Địa điểm</h2>
              <p className={`mt-1 flex items-start gap-2 text-xl leading-7 text-[#1f45b5] ${tay}`}><MapPin aria-hidden="true" size={18} className="mt-1.5 shrink-0" /> <span>{d.noi}{d.ganDung ? ' *' : ''}</span></p>
              {d.ganDung && <p className="mt-1 text-xs text-slate-600">* Vị trí trên bản đồ chỉ đúng tới mức huyện.</p>}
              {d.the && <>
                <h2 className={`mt-5 text-xl font-extrabold text-[#1f45b5] ${td}`}>Từ khoá</h2>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {d.the.map(t => <li key={t} className="rounded-lg bg-[#dbe4f8] px-2.5 py-1 text-sm font-bold text-[#1f45b5]">#{t}</li>)}
                </ul>
              </>}
            </div>

            <p className={`text-xl leading-8 text-[#1f45b5] lg:text-2xl lg:leading-9 ${tay}`}>{d.moTa}</p>

            {/* Con tem: nơi đọc thêm */}
            <div className="relative mx-auto w-full max-w-64 rotate-2 drop-shadow-[0_8px_12px_rgba(15,23,42,0.18)]">
              <span aria-hidden="true" className="absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 -rotate-3 bg-[#dff3e4]" />
              <div className="p-2" style={{ background: 'radial-gradient(circle at 7px 7px, transparent 5px, #ffffff 5.5px) -7px -7px / 14px 14px' }}>
                <div className="border-2 border-[#1f45b5]/30 bg-white px-4 py-5">
                  <h2 className={`text-center text-xl font-extrabold text-[#1f45b5] ${td}`}>Đọc thêm</h2>
                  <ul className="mt-3 space-y-1">
                    <li>
                      <a href={d.baiViet ?? FANPAGE} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 rounded-lg px-2 py-1.5 text-base font-semibold text-[#1f45b5] transition-colors hover:bg-[#f4f7fd]">
                        <ArrowUpRight aria-hidden="true" size={20} className="shrink-0" /> {d.baiViet ? 'Bài trên fanpage' : 'Fanpage của Đội'}
                      </a>
                    </li>
                    {d.lenBao && (
                      <li>
                        <a href={d.lenBao.link} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 rounded-lg px-2 py-1.5 text-base leading-tight font-semibold text-[#13703a] transition-colors hover:bg-[#f3fbf5]">
                          <Newspaper aria-hidden="true" size={20} className="shrink-0" />
                          <span>{d.lenBao.bao}<span className="block text-sm font-normal">{d.lenBao.ngay}</span></span>
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <ChiNgang veTrai />

          {/* Hàng 2: cụm ảnh kẹp · bản đồ */}
          <div className="relative grid items-start gap-12 py-4 lg:grid-cols-[1.35fr_1fr] lg:px-4">
            <ChiDoc ben="trai" />
            <section aria-labelledby="hinh-anh">
              <h2 id="hinh-anh" className={`w-fit -rotate-1 text-xl sm:text-2xl ${nhan}`}>Hình ảnh chuyến đi</h2>
              {cumAnh.length ? (
                <ul className="mt-16 flex flex-wrap justify-center gap-x-4 gap-y-14 sm:gap-x-6">
                  {cumAnh.map((a, i) => (
                    <li key={a.src} className={`relative ${rongAnh} ${['-rotate-3', 'rotate-2', '-rotate-1', 'rotate-3', '-rotate-2'][cumAnh.length === 1 ? 2 : i % 5]}`}>
                      <KepGo />
                      <div className="rounded-sm bg-white p-2 shadow-[0_12px_22px_-12px_rgba(15,23,42,0.35)]">
                        <AnhPhongTo src={a.src} alt={a.alt} chuThich={coCum ? undefined : d.chuThichAnh} className={`w-full object-cover ${cumAnh.length === 1 ? 'aspect-[4/3]' : 'aspect-[4/5]'}`} />
                        {!coCum && d.chuThichAnh && <p className={`px-2 pt-3 pb-1 text-center text-lg leading-tight text-[#1f45b5] ${tay}`}>{d.chuThichAnh}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 grid aspect-[4/3] place-items-center bg-[#dbe4f8] text-sm text-[#1f45b5]"><span><ImageOff aria-hidden="true" className="mx-auto mb-1" />Chưa có ảnh trên web</span></p>
              )}
            </section>

            <section aria-labelledby="tren-ban-do" className="mx-auto w-full max-w-md">
              <h2 id="tren-ban-do" className={`relative z-10 mx-auto -mb-5 w-fit rotate-1 text-xl sm:text-2xl ${nhan}`}>Trên bản đồ</h2>
              <VienTemThu bo="rounded-2xl">
                <div className="overflow-hidden rounded-2xl"><BanDoNho lat={d.lat} lon={d.lon} so={d.so} chuDay={td} ban={d.trongQuyNhon ? 70 : 150} /></div>
              </VienTemThu>
            </section>
          </div>

          {/* Hàng 3: việc đã làm · lời kể trên trang giấy kẻ */}
          {cd && (
            <div className="mt-20 grid items-start gap-10 lg:grid-cols-[19rem_1fr] lg:gap-14 lg:px-4">
              <section aria-labelledby="viec-da-lam" className="lg:sticky lg:top-28">
                <h2 id="viec-da-lam" className={`w-fit -rotate-1 text-xl sm:text-2xl ${nhan}`}>Những việc đã làm</h2>
                <ul className="mt-5 space-y-3">
                  {cd.viec.map(v => (
                    <li key={v} className={`flex items-start gap-3 text-xl leading-7 text-[#1f45b5] ${tay}`}>
                      <Check aria-hidden="true" size={20} strokeWidth={3} className="mt-1 shrink-0 text-[#16883f]" /> {v}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="chuyen-chuyen-di">
                <h2 id="chuyen-chuyen-di" className={`relative z-10 ml-5 w-fit rotate-1 text-xl sm:ml-8 sm:text-2xl ${nhan}`}>Chuyện chuyến đi</h2>
                <div className="relative -mt-5 rounded-2xl bg-white px-5 pt-12 pb-8 sm:px-10 sm:pt-14 sm:pb-10">
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
                  <div className="relative max-w-[68ch] space-y-8">
                    {cd.chuyen.map(c => (
                      <article key={c.tieuDe}>
                        <h3 className={`text-2xl leading-tight font-extrabold text-[#1f45b5] ${td}`}>{c.tieuDe}</h3>
                        <p className="mt-2 text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">{c.ke}</p>
                        {c.link && (
                          <a href={c.link} target="_blank" rel="noopener noreferrer" aria-label={`Đọc bài gốc: ${c.tieuDe}`} className="mt-1 inline-flex min-h-8 items-center gap-1 text-base font-semibold text-[#13703a] underline-offset-4 hover:underline">
                            Đọc bài gốc <ArrowUpRight aria-hidden="true" size={16} />
                          </a>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>

        {/* Điểm trước / sau */}
        <nav aria-label="Điểm đến khác" className="mx-auto mt-20 grid max-w-6xl gap-5 sm:grid-cols-2 2xl:max-w-7xl">
          {[{ diem: truoc, nhanDe: 'Chuyến trước' }, { diem: sau, nhanDe: 'Chuyến tiếp theo' }].map(({ diem, nhanDe }) => {
            if (!diem) return null;
            const tiep = diem === sau;
            return (
              <Link key={diem.so} href={`/diemden/${diem.so}`}
                className={`group relative flex items-center gap-4 rounded-2xl border-2 border-[#1f45b5]/25 bg-white p-3 transition-colors hover:border-[#1f45b5] hover:bg-[#f4f7fd] ${tiep ? 'sm:col-start-2 sm:flex-row-reverse sm:text-right' : ''}`}>
                {diem.anh && <img src={diem.anh} alt="" loading="lazy" decoding="async" width={590} height={394} className="aspect-[4/3] w-28 shrink-0 rounded-xl object-cover sm:w-36" />}
                <span className="min-w-0 flex-1">
                  <span className={`flex items-center gap-1.5 text-sm font-semibold text-[#13703a] ${tiep ? 'sm:justify-end' : ''}`}>
                    {!tiep && <ArrowLeft aria-hidden="true" size={16} />} {nhanDe} {tiep && <ArrowRight aria-hidden="true" size={16} />}
                  </span>
                  <span className={`mt-1 block text-lg leading-tight font-extrabold text-balance text-[#1f45b5] sm:text-xl ${td}`}>{diem.ten}</span>
                  <span className={`mt-1 block text-base leading-tight text-[#4a63a8] ${tay}`}>{diem.ngay}</span>
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </KhungSoTay>
  );
}
