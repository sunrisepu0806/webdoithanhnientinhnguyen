import type { CSSProperties, ReactNode } from 'react';
import { Baloo_2, Pangolin } from 'next/font/google';
import { Camera, Heart, Mail, MapPin, Mic, Music, Package, Palette, PenLine, Star, Wrench } from 'lucide-react';
import ChuyenMau from '../ChuyenMau';
import { BoLocNetTay, Doodle } from './NetVe';
import { AnhPhongTo, HienDan, KhungChuyenDong } from './ChuyenDong';
import BanDo from './BanDo';
import NhatKy from './NhatKy';
import HoChieu from './HoChieu';
import BaoChi from './BaoChi';
import { EMAIL } from '../../_trang-chu/CacMuc';
import { FANPAGE, cacBan, cauHoi, lyDoDongHanh } from '../../_trang-chu/noi-dung';
import { currentRankingMonth, firstRankingMonth, loadRanking } from '@/lib/bang-xep-hang';

const baloo = Baloo_2({ subsets: ['latin', 'vietnamese'], weight: ['600', '700', '800'] });
const pangolin = Pangolin({ subsets: ['latin', 'vietnamese'], weight: '400' });
const td = baloo.className;
const tay = pangolin.className;

export const metadata = { title: 'Mẫu 5 · Sổ tay tình nguyện | Đội TNTN QNU' };

const XANH = '#1e3a8a';
const giay: CSSProperties = {
  backgroundColor: '#eef4fc',
  backgroundImage: 'repeating-linear-gradient(45deg, rgba(30,58,138,0.06) 0 1px, transparent 1px 4px), repeating-linear-gradient(-45deg, rgba(30,58,138,0.06) 0 1px, transparent 1px 5px)',
};
const menu = [['ban-do', 'Bản đồ'], ['nhat-ky', 'Nhật ký'], ['ve-chung-to', 'Về chúng tớ'], ['ho-chieu', 'Hộ chiếu'], ['bang-vang', 'Bảng vàng']];
const iconMang: Record<string, typeof Camera> = { 'Chụp ảnh': Camera, Content: PenLine, 'Kỹ thuật': Wrench, 'Thiết kế': Palette, 'Hậu cần': Package, 'MC & hoạt náo': Mic, 'Văn nghệ': Music };

function MepSong({ len = false, mau = XANH }: { len?: boolean; mau?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 40" preserveAspectRatio="none" className={`block h-5 w-full sm:h-7 ${len ? 'rotate-180' : ''}`}>
      <path d="M0 0 H1440 V18 C1380 34 1320 6 1260 20 C1200 34 1140 6 1080 20 C1020 34 960 6 900 20 C840 34 780 6 720 20 C660 34 600 6 540 20 C480 34 420 6 360 20 C300 34 240 6 180 20 C120 34 60 6 0 20 Z" fill={mau} />
    </svg>
  );
}

function TieuDe({ nho, children }: { nho: string; children: ReactNode }) {
  return (
    <HienDan className="relative mx-auto w-fit text-center">
      <Doodle loai="sao" className="-top-2 -left-12 size-9 -rotate-12" />
      <Doodle loai="tim" className="-right-12 bottom-0 size-9 rotate-12" />
      <p className={`text-xl text-sky-600 ${tay}`}>{nho}</p>
      <h2 className={`text-4xl leading-none font-extrabold tracking-wide text-[#1e3a8a] uppercase sm:text-5xl ${td}`} style={{ textShadow: '3px 3px 0 #bfdbfe' }}>{children}</h2>
    </HienDan>
  );
}

function Polaroid({ src, chu, moTa, xoay }: { src: string; chu: string; moTa: string; xoay: string }) {
  return (
    <figure className={`relative w-full rounded-sm bg-white p-2.5 pb-10 shadow-[0_6px_12px_-6px_rgba(30,58,138,0.35)] transition hover:z-10 hover:rotate-0 ${xoay}`}>
      <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 bg-sky-200/80" />
      <AnhPhongTo src={src} alt={moTa} chuThich={moTa} className="aspect-square w-full object-cover" />
      <figcaption className={`absolute inset-x-0 bottom-2 text-center text-lg text-[#1e3a8a] ${tay}`}>{chu}</figcaption>
    </figure>
  );
}

export default async function Mau5() {
  const month = currentRankingMonth() < firstRankingMonth ? firstRankingMonth : currentRankingMonth();
  const { rows } = await loadRanking(month);

  return (
    <div data-trang-mau style={giay} className="relative overflow-x-clip pb-24 text-slate-700">
      <BoLocNetTay />
      <KhungChuyenDong>
      {/* Thanh trên cùng có mép sóng */}
      <header className="sticky top-0 z-50">
        <div className="bg-[#1e3a8a]">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
            <a href="#" className={`flex items-center gap-2 text-3xl leading-none font-extrabold tracking-wide text-white ${td}`} style={{ textShadow: '2px 2px 0 #38bdf8' }}>
              <img src="/logo.png" alt="" className="size-9 rounded-full ring-2 ring-white" /> TNTN QNU
            </a>
            <nav className="hidden gap-7 lg:flex">
              {menu.map(([id, ten]) => <a key={id} href={'#' + id} className={`text-lg font-bold tracking-wide text-sky-100 uppercase transition hover:text-white ${td}`}>{ten}</a>)}
            </nav>
          </div>
        </div>
        <MepSong />
      </header>

      {/* BẢN ĐỒ */}
      <section id="ban-do" className="scroll-mt-24 px-4 pt-2 pb-10 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h1 className="sr-only">Bản đồ tình nguyện — Đội Thanh niên Tình nguyện QNU</h1>
          <p className={`mb-1 text-center text-xl text-sky-700 lg:hidden ${tay}`}>Bấm vào từng ghim để xem chuyến đi nhé!</p>
          <BanDo chuTay={tay} chuDay={td} />
        </div>
      </section>

      {/* BÁO CHÍ NÓI VỀ ĐỘI */}
      <BaoChi chuDay={td} chuTay={tay} />

      {/* NHẬT KÝ THIỆN NGUYỆN */}
      <section id="nhat-ky" className="scroll-mt-24 px-5 pt-6 pb-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <TieuDe nho="52 bài từ fanpage, 2023 – 2026">Nhật ký thiện nguyện</TieuDe>
          <HienDan tre={0.1} className="mt-10"><NhatKy chuDay={td} chuTay={tay} /></HienDan>
        </div>
      </section>

      {/* VỀ CHÚNG TỚ */}
      <section id="ve-chung-to" className="scroll-mt-24 px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <TieuDe nho="Xin chào, tụi mình là…">Về chúng tớ</TieuDe>
          <HienDan className="mt-12">
            <figure className="relative mx-auto max-w-4xl rotate-[-1deg] rounded-md bg-white p-3 pb-16 shadow-[0_10px_20px_-10px_rgba(30,58,138,0.4)] sm:p-4 sm:pb-20">
              <span aria-hidden="true" className="absolute -top-4 left-10 h-8 w-28 -rotate-6 bg-sky-200/85" />
              <span aria-hidden="true" className="absolute -top-4 right-10 h-8 w-28 rotate-6 bg-amber-200/85" />
              <div className="rounded-sm"><AnhPhongTo src="/hoat-dong/team.jpg" alt="Tập thể Đội Thanh Niên Tình Nguyện QNU" chuThich="Tập thể Đội Thanh Niên Tình Nguyện QNU" className="aspect-[16/9] w-full object-cover" /></div>
              <figcaption className="absolute inset-x-4 bottom-3 flex flex-col items-center gap-0.5 text-center sm:bottom-4">
                <span className={`text-2xl text-[#1e3a8a] sm:text-3xl ${tay}`}>Đội Thanh Niên Tình Nguyện QNU</span>
                <span className="text-xs text-slate-500 sm:text-sm">Thành lập 27/04/2023 từ tiền thân là Đội Phản ứng nhanh Trường Đại học Quy Nhơn · trực thuộc Hội Sinh viên Trường</span>
              </figcaption>
              <Doodle loai="tim" className="-right-5 -bottom-5 size-12 rotate-12" />
              <Doodle loai="sao" className="-top-6 -left-6 size-12 -rotate-12" />
            </figure>
          </HienDan>
          <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
            <HienDan huong="trai"><div className="relative rounded-2xl bg-white p-7 sm:p-9"
              style={{ backgroundImage: 'repeating-linear-gradient(transparent 0 31px, #dbeafe 31px 32px)', backgroundPosition: '0 14px' }}>
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] border-[2.5px] border-[#1e3a8a] [filter:url(#net-tay)]" />
              <span aria-hidden="true" className="absolute top-0 bottom-0 left-6 w-0.5 bg-rose-200 sm:left-8" />
              <div className="pl-5 sm:pl-6">
                <p className={`text-2xl leading-8 text-[#1e3a8a] ${tay}`}>Giữa những ngày lên giảng đường, tụi mình dành thời gian cùng làm điều có ích cho cộng đồng.</p>
                <p className={`mt-4 text-xl leading-8 text-slate-600 ${tay}`}>Có người thích cầm máy ảnh, có người khéo chuẩn bị, có người mang tiếng cười đến buổi sinh hoạt. Mỗi người một thế mạnh, cùng góp vào tinh thần “Kết nối sức trẻ – Lan tỏa yêu thương”.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3 pl-5 sm:pl-6">
                {[['Thành lập', '27.04.2023'], ['Trực thuộc', 'Hội Sinh viên'], ['Tiền thân', 'Đội PƯN']].map(([nhan, gt], i) => (
                  <span key={nhan} className={`grid size-24 place-items-center rounded-full border-[3px] border-dashed border-[#1e3a8a]/60 text-center leading-tight text-[#1e3a8a] ${['-rotate-6', 'rotate-3', '-rotate-2'][i]}`}>
                    <span><span className="block text-[10px] font-bold tracking-wider uppercase">{nhan}</span><span className={`block text-base font-extrabold ${td}`}>{gt}</span></span>
                  </span>
                ))}
              </div>
            </div></HienDan>
            <div className="grid grid-cols-3 gap-3 sm:gap-5">
              <HienDan huong="phai" tre={0.05}><Polaroid src="/hoat-dong/m6-khoi-thong.jpg" chu="Mùa hè xanh 2026" moTa="Tình nguyện viên cùng khơi thông mương tại M6" xoay="-rotate-6 translate-y-4" /></HienDan>
              <HienDan huong="phai" tre={0.2}><Polaroid src="/anh1.jpg" chu="Hội thao" moTa="Thành viên Đội tại Hội thao Trường Đại học Quy Nhơn" xoay="rotate-3" /></HienDan>
              <HienDan huong="phai" tre={0.35}><Polaroid src="/hoat-dong/trung-thu-mua-lan.jpg" chu="Trung thu cho em" moTa="Múa lân trong chương trình Trung thu cho em 2025" xoay="-rotate-2 translate-y-6" /></HienDan>
            </div>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {lyDoDongHanh.map(({ ten, moTa }, i) => (
              <HienDan key={ten} tre={i * 0.12} className="relative rounded-2xl bg-white/70 p-6">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] border-[2.5px] border-[#1e3a8a] [filter:url(#net-tay)]" />
                <span className={`absolute -top-5 left-6 grid size-11 place-items-center rounded-full bg-[#1e3a8a] text-xl font-extrabold text-white ring-4 ring-[#f3f7fd] ${td}`}>{i + 1}</span>
                <p className={`mt-3 text-2xl font-extrabold text-[#1e3a8a] ${td}`}>{ten}</p>
                <p className="mt-1 text-sm leading-6">{moTa}</p>
              </HienDan>
            ))}
          </div>
        </div>
      </section>

      {/* CÁC BAN — VÉ */}
      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <TieuDe nho="Chọn một tấm vé để bắt đầu">Các ban của Đội</TieuDe>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {cacBan.map((ban, i) => (
              <HienDan key={ban.ten} huong={i === 0 ? 'trai' : 'phai'}><article className="relative grid rounded-3xl bg-white/80 sm:grid-cols-[9rem_1fr]">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] border-[2.5px] border-[#1e3a8a] [filter:url(#net-tay)]" />
                <div className={`relative flex flex-col items-center justify-center gap-1 rounded-t-3xl p-5 text-white sm:rounded-l-3xl sm:rounded-tr-none ${i === 0 ? 'bg-[#1e3a8a]' : 'bg-sky-600'}`}>
                  <span className={`text-sm tracking-widest uppercase opacity-80 ${td}`}>Vé số</span>
                  <span className={`text-6xl leading-none font-extrabold ${td}`}>0{i + 1}</span>
                  <span aria-hidden="true" className="absolute top-0 -right-2.5 bottom-0 hidden w-5 bg-[radial-gradient(circle,#fff_6px,transparent_6.5px)] bg-[length:20px_20px] sm:block" />
                </div>
                <div className="p-6">
                  <h3 className={`text-3xl leading-none font-extrabold text-[#1e3a8a] ${td}`}>{ban.ten}</h3>
                  <p className={`mt-1 text-lg text-sky-700 ${tay}`}>{ban.khauHieu}</p>
                  <ul className="mt-4 grid grid-cols-2 gap-2">
                    {ban.mang.map(m => {
                      const Icon = iconMang[m.ten];
                      return <li key={m.ten} className="flex items-center gap-2 rounded-xl bg-blue-50 px-3 py-2 text-sm font-semibold text-[#1e3a8a]"><Icon aria-hidden="true" size={16} /> {m.ten}</li>;
                    })}
                  </ul>
                </div>
              </article></HienDan>
            ))}
          </div>
        </div>
      </section>

      {/* BẢNG VÀNG — TEM */}
      <section id="bang-vang" className="scroll-mt-24">
        <MepSong len mau="#dbeafe" />
        <div className="bg-[#dbeafe] px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <TieuDe nho={`Những bạn chăm chỉ nhất tháng ${Number(month.slice(5))}`}>Bảng vàng</TieuDe>
            <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-5">
              {rows.slice(0, 5).map((row, i) => (
                <HienDan key={row.name} huong="dau" tre={0.15 + i * 0.14}><div className={`h-full p-2 drop-shadow-[0_10px_14px_rgba(30,58,138,0.25)] ${['-rotate-3', 'rotate-2', '-rotate-1', 'rotate-3', '-rotate-2'][i]}`}
                  style={{ background: 'radial-gradient(circle at 6px 6px, transparent 4px, #fff 4.5px) -6px -6px / 12px 12px' }}>
                  <div className="flex h-full flex-col items-center border-2 border-[#1e3a8a]/20 bg-white p-4 text-center">
                    <span className={`text-5xl leading-none font-extrabold ${row.rank === 1 ? 'text-amber-500' : 'text-[#1e3a8a]'} ${td}`}>#{row.rank}</span>
                    {row.rank === 1 && <Star aria-hidden="true" className="mt-1 size-5 fill-amber-400 text-amber-400" />}
                    <p className={`mt-2 text-xl leading-tight font-bold text-[#1e3a8a] ${td}`}>{row.name}</p>
                    <p className={`mt-1 text-base text-sky-700 ${tay}`}>{row.points} điểm{row.team ? ' · Tổ ' + row.team : ''}</p>
                  </div>
                </div></HienDan>
              ))}
            </div>
            <p className={`mt-8 text-center text-lg text-[#1e3a8a]/80 ${tay}`}>{rows.length} bạn đã có điểm trong tháng này — cố lên nha!</p>
          </div>
        </div>
        <MepSong mau="#dbeafe" />
      </section>

      {/* HỘ CHIẾU — TRA CỨU */}
      <section id="ho-chieu" className="scroll-mt-24 px-5 pt-16 pb-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <TieuDe nho="Mở hộ chiếu của bạn ra xem nào">Hộ chiếu tình nguyện</TieuDe>
          <HienDan className="mt-10"><HoChieu chuDay={td} chuTay={tay} /></HienDan>
        </div>
      </section>

      {/* HỎI ĐÁP */}
      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <TieuDe nho="Bạn hỏi, tụi mình trả lời">Hỏi nhanh đáp gọn</TieuDe>
          <div className="mt-10 space-y-3">
            {cauHoi.map(({ hoi, dap }, i) => (
              <HienDan key={hoi} tre={i * 0.08}><details className="group relative rounded-2xl bg-white/70 px-5">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] border-[2.5px] border-[#1e3a8a] [filter:url(#net-tay)]" />
                <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-xl font-bold text-[#1e3a8a] [&::-webkit-details-marker]:hidden ${td}`}>
                  {hoi}<span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#1e3a8a] text-white transition group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 text-sm leading-6">{dap}</p>
              </details></HienDan>
            ))}
          </div>
        </div>
      </section>

      {/* CHÂN TRANG */}
      <footer>
        <MepSong len />
        <div className="bg-[#1e3a8a] px-5 pt-10 pb-24 text-sky-100 sm:px-8">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
            <div>
              <p className={`text-3xl font-extrabold text-white ${td}`} style={{ textShadow: '2px 2px 0 #38bdf8' }}>TNTN QNU</p>
              <p className={`mt-2 text-lg ${tay}`}>Kết nối sức trẻ – Lan tỏa yêu thương</p>
            </div>
            <div className="text-sm leading-7">
              <p className={`text-lg font-bold tracking-wider text-white uppercase ${td}`}>Địa chỉ liên lạc</p>
              <p className="flex items-start gap-2"><MapPin aria-hidden="true" size={16} className="mt-1.5 shrink-0" /> Trường Đại học Quy Nhơn, 170 An Dương Vương, Quy Nhơn</p>
              <a href={'mailto:' + EMAIL} className="flex items-center gap-2 hover:text-white"><Mail aria-hidden="true" size={16} /> {EMAIL}</a>
            </div>
            <div className="text-sm leading-7">
              <p className={`text-lg font-bold tracking-wider text-white uppercase ${td}`}>Theo dõi chúng tớ</p>
              <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white"><Heart aria-hidden="true" size={16} /> Fanpage Đội TNTN QNU</a>
              <p className="mt-4 text-xs text-sky-200/70">© 2026 Đội Thanh niên Tình nguyện QNU</p>
            </div>
          </div>
        </div>
      </footer>
      </KhungChuyenDong>
      <ChuyenMau hienTai="/mau/5" />
    </div>
  );
}
