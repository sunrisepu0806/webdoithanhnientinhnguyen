import type { CSSProperties } from 'react';
import { Montserrat } from 'next/font/google';
import { Building2, CalendarDays, Camera, HandHeart, Heart, Image as Anh, MapPin, MessageCircle, Music, Play, Plus, Sun, Users } from 'lucide-react';
import ChuyenMau from '../ChuyenMau';
import TheCacBan from './TheCacBan';
import { Clay, ManHinh, MatCuoi, Ngoc } from './Clay';
import LinhVat3D from './LinhVat3D';
import TraCuuThanhVien from '../../_trang-chu/TraCuuThanhVien';
import { EMAIL } from '../../_trang-chu/CacMuc';
import { FANPAGE, cauHoi, huongHoatDong, lyDoDongHanh, muaHeXanh } from '../../_trang-chu/noi-dung';
import { currentRankingMonth, firstRankingMonth, loadRanking, nameInitial } from '@/lib/bang-xep-hang';

const montserrat = Montserrat({ subsets: ['latin', 'vietnamese'], weight: ['600', '700', '800'] });
const td = montserrat.className;

export const metadata = { title: 'Mẫu 4 · Pastel | Đội TNTN QNU' };

const menu = [['ve-doi', 'Về Đội'], ['cac-ban', 'Các ban'], ['hanh-trinh', 'Hành trình'], ['xep-hang', 'Xếp hạng'], ['tra-cuu', 'Tra cứu']];
const blob: CSSProperties = { borderRadius: '63% 37% 54% 46% / 55% 48% 52% 45%' };
const blob2: CSSProperties = { borderRadius: '41% 59% 38% 62% / 57% 36% 64% 43%' };
const nutVang = 'inline-flex min-h-11 items-center justify-center rounded-full bg-gradient-to-b from-amber-300 to-amber-400 px-8 text-sm font-semibold text-white shadow-[0_12px_24px_-8px_rgba(245,158,11,0.75),inset_0_2px_4px_rgba(255,255,255,0.5)] transition hover:-translate-y-0.5';
const theKinh = 'rounded-2xl bg-white/60 shadow-[0_18px_40px_-20px_rgba(76,81,191,0.35)] ring-1 ring-white/80 backdrop-blur-md';

const iconHuong = [Building2, HandHeart, Users];
const mauHuong = ['from-sky-300 to-indigo-500', 'from-rose-300 to-pink-500', 'from-violet-300 to-purple-600'];

const buoc = [
  { moc: 'Tiền thân', ten: 'Đội Phản ứng nhanh', mau: 'from-pink-300 to-pink-500' },
  { moc: '27.04.2023', ten: 'Thành lập Đội', mau: 'from-amber-200 to-amber-400' },
  { moc: '11.2025', ten: 'Hỗ trợ sau bão', mau: 'from-indigo-300 to-violet-500', lon: true },
  { moc: '01.2026', ten: 'Chủ nhật xanh', mau: 'from-rose-300 to-rose-500' },
  { moc: '07.2026', ten: 'Mùa hè xanh', mau: 'from-sky-200 to-sky-500' },
];

function Cham({ className }: { className: string }) {
  return <span aria-hidden="true" className={`pointer-events-none absolute rounded-full ${className}`} />;
}

export default async function Mau4() {
  const month = currentRankingMonth() < firstRankingMonth ? firstRankingMonth : currentRankingMonth();
  const { rows } = await loadRanking(month);

  return (
    <div data-trang-mau className="relative overflow-hidden bg-[radial-gradient(48rem_36rem_at_-5%_-5%,#b5f0e2,transparent_62%),radial-gradient(40rem_34rem_at_105%_8%,#f9c6e4,transparent_62%),radial-gradient(46rem_36rem_at_20%_32%,#f6d4f5,transparent_60%),radial-gradient(50rem_40rem_at_85%_42%,#cfd2ff,transparent_62%),radial-gradient(46rem_36rem_at_10%_62%,#c2f1f4,transparent_62%),radial-gradient(46rem_36rem_at_95%_80%,#fbd9e9,transparent_62%),radial-gradient(46rem_36rem_at_30%_96%,#d4f4ec,transparent_62%),linear-gradient(#f2f7ff,#f2f7ff)] pb-28 text-slate-500">
      {/* Trang trí nổi */}
      <Cham className="top-[5%] left-[52%] size-2 bg-indigo-500" />
      <Cham className="top-[6%] right-[7%] size-2.5 bg-emerald-400" />
      <Cham className="top-[13%] left-[37%] size-2.5 bg-teal-400" />
      <Cham className="top-[15%] right-[5%] size-2.5 bg-orange-400" />
      <Cham className="top-[24%] left-[52%] size-2 bg-indigo-300" />
      <Cham className="top-[31%] left-[16%] size-2.5 bg-emerald-400" />
      <Cham className="top-[30%] right-[14%] size-2.5 bg-indigo-600" />
      <Cham className="top-[57%] left-[6%] size-2 bg-violet-300" />
      <Cham className="top-[66%] right-[10%] size-2.5 bg-pink-400" />
      <Ngoc className="top-[2.5%] left-[12%] size-12 opacity-80" />
      <Ngoc className="top-[11%] right-[2%] size-16" />
      <Ngoc className="top-[18%] -left-5 size-12" />
      <Ngoc className="top-[44%] left-[33%] size-9" />
      <Ngoc className="top-[74%] -left-6 size-16" />
      <MatCuoi className="top-[27%] -left-6 size-16 sm:left-2 sm:size-20" />
      <MatCuoi tim className="top-[52%] -right-6 size-16 sm:right-2 sm:size-20" />

      <header className="relative z-20 mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#" className={`flex items-center gap-2.5 text-sm font-bold text-slate-900 ${td}`}><img src="/logo.png" alt="" className="size-9 rounded-full shadow" /> Đội TNTN QNU</a>
        <nav className="hidden items-center gap-9 text-xs font-medium text-slate-500 md:flex">
          {menu.map(([id, ten]) => <a key={id} href={'#' + id} className="transition hover:text-indigo-600">{ten}</a>)}
          <a href="#lien-he" className="rounded-full bg-white px-6 py-2.5 font-bold text-indigo-600 shadow-[0_10px_26px_-10px_rgba(79,70,229,0.55)]">Liên hệ</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-20 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h1 className={`text-[2.15rem] font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-[3.1rem] ${td}`}>
            Đội Thanh niên<br /><span className="text-indigo-500">Tình nguyện</span> QNU
          </h1>
          <p className="mt-4 text-base font-medium text-slate-500">Kết nối sức trẻ — lan tỏa yêu thương, từ năm 2023.</p>
          <ul className="mt-9 max-w-md space-y-3">
            {huongHoatDong.map(({ ten, moTa }, i) => {
              const Icon = iconHuong[i];
              return (
                <li key={ten} className={`flex items-center gap-4 p-3 pr-5 ${theKinh}`}>
                  <Clay mau={mauHuong[i]} className="size-12 shrink-0"><Icon size={22} /></Clay>
                  <span><span className={`block text-[13px] font-bold text-slate-900 ${td}`}>{ten}</span><span className="block text-[11px] leading-4 text-slate-400">{moTa}</span></span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
          <span aria-hidden="true" className="absolute top-[4%] right-[-2%] size-[70%] rounded-full bg-[radial-gradient(circle,#a5b4fc_0%,#818cf8_35%,transparent_70%)] opacity-70 blur-2xl" />
          <span aria-hidden="true" className="absolute top-[14%] left-[16%] h-[74%] w-[78%] bg-gradient-to-br from-amber-300 to-amber-400 shadow-[0_30px_60px_-30px_rgba(217,119,6,0.7)]" style={blob} />
          <span aria-hidden="true" className="absolute top-[34%] left-[2%] h-[42%] w-[34%] -rotate-12 bg-gradient-to-br from-sky-300 to-sky-500" style={blob2} />
          <LinhVat3D id="hero" className="absolute -top-[6%] left-[14%] h-[104%] w-[72%] motion-safe:animate-[bong-benh_5s_ease-in-out_infinite]" />
          <MatCuoi className="top-[6%] left-[6%] size-14 -rotate-12" />
          <div className={`absolute bottom-[2%] left-[-2%] flex items-center gap-2.5 p-1.5 pr-3.5 ${theKinh}`}>
            <img src="/anh4.jpg" alt="Đội tại Mùa hè xanh 2026" className="size-11 rounded-xl object-cover" />
            <span className="text-[11px] leading-tight font-semibold text-slate-700">Mùa hè xanh<br /><span className="font-normal text-slate-400">07.2026</span></span>
          </div>
          <Clay mau="from-amber-300 to-orange-500" className="absolute top-[44%] right-[-2%] size-11 rotate-12"><span className="text-lg">★</span></Clay>
          <div className={`absolute right-[2%] bottom-[10%] flex items-center gap-2.5 px-3 py-2 ${theKinh}`}>
            <Clay mau="from-sky-300 to-indigo-500" className="size-8 rotate-6"><Sun size={15} /></Clay>
            <span className="text-[11px] leading-tight font-semibold text-indigo-600">Hơn 3 năm<br />lan tỏa</span>
          </div>
        </div>
      </section>

      {/* THẺ TAB CÁC BAN */}
      <section id="cac-ban" className="relative z-10 mx-auto max-w-5xl scroll-mt-6 px-5 pb-28 sm:px-8"><TheCacBan tieuDeClass={td} /></section>

      {/* VÌ SAO */}
      <section id="ve-doi" className="relative z-10 mx-auto max-w-5xl scroll-mt-6 px-5 pb-28 text-center sm:px-8">
        <h2 className={`text-2xl font-bold text-slate-900 sm:text-[1.9rem] ${td}`}>Vì sao đồng hành cùng Đội?</h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6">Đội Thanh niên Tình nguyện QNU — thành lập 27/04/2023 từ Đội Phản ứng nhanh, trực thuộc Hội Sinh viên Trường Đại học Quy Nhơn.</p>
        <ul className="mt-14 grid gap-10 text-left md:grid-cols-3 md:gap-6">
          {lyDoDongHanh.map(({ ten, moTa }, i) => (
            <li key={ten} className="flex items-start gap-4">
              <ManHinh kieu={i as 0 | 1 | 2} />
              <span className="pt-2"><span className={`block text-sm font-bold leading-snug text-slate-900 ${td}`}>{ten}</span><span className="mt-2 block text-xs leading-5 text-slate-400">{moTa}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* MÙA HÈ XANH */}
      <section id="hanh-trinh" className="relative z-10 mx-auto grid max-w-6xl scroll-mt-6 items-center gap-14 px-5 pb-28 sm:px-8 lg:grid-cols-2">
        <div className="relative mx-auto aspect-[10/9] w-full max-w-lg">
          <span aria-hidden="true" className="absolute right-[4%] bottom-[0%] h-[66%] w-[80%] rotate-6 bg-gradient-to-br from-amber-300 to-amber-400" style={blob} />
          <span aria-hidden="true" className="absolute bottom-[6%] left-[2%] h-[70%] w-[80%] bg-gradient-to-br from-sky-200 via-indigo-200 to-violet-300" style={blob2} />
          <div className="absolute bottom-[10%] left-[10%] h-[62%] w-[66%] overflow-hidden ring-[6px] ring-white/90" style={blob2}>
            <img src="/hoat-dong/m6-khoi-thong.jpg" alt="Tình nguyện viên cùng khơi thông mương tại M6" className="size-full object-cover" />
          </div>
          <Clay mau="from-sky-300 to-sky-500" className="absolute top-[12%] left-[10%] size-14 -rotate-6"><Sun size={24} /></Clay>
          <Clay mau="from-indigo-200 to-indigo-400" className="absolute top-[0%] left-[34%] size-12 rotate-6"><Anh size={20} /></Clay>
          <Clay mau="from-rose-300 to-rose-500" className="absolute top-[6%] left-[56%] size-12 -rotate-12"><Play size={18} className="fill-white" /></Clay>
          <Clay mau="from-emerald-300 to-emerald-500" className="absolute top-[40%] left-[-2%] size-12 rotate-12"><MessageCircle size={20} /></Clay>
          <Clay mau="from-violet-300 to-fuchsia-400" className="absolute top-[20%] right-[4%] h-10 w-20 -rotate-12 !rounded-xl"><Music size={18} /></Clay>
          <Clay mau="from-pink-300 to-pink-500" className="absolute right-[0%] bottom-[30%] size-11 rotate-6"><Camera size={18} /></Clay>
          {['top-[30%] left-[30%]', 'top-[22%] left-[52%]', 'top-[42%] right-[18%]'].map(pos => <Plus key={pos} aria-hidden="true" size={18} className={`absolute text-indigo-400 ${pos}`} />)}
        </div>
        <div>
          <h2 className={`text-2xl font-bold leading-snug text-slate-900 sm:text-[1.9rem] ${td}`}>Mùa hè xanh 2026 —<br />một mùa hè, <span className="text-amber-400">5 ngày rực rỡ!</span></h2>
          <p className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-slate-400"><span className="flex items-center gap-1"><CalendarDays aria-hidden="true" size={14} /> {muaHeXanh.thoiGian}</span><span className="flex items-center gap-1"><MapPin aria-hidden="true" size={14} /> {muaHeXanh.diaDiem}</span></p>
          <p className="mt-5 max-w-md text-sm leading-6">Đội cùng bà con {muaHeXanh.viecDaLam.map(v => v.charAt(0).toLowerCase() + v.slice(1)).join(', ')}. Một chuyến đi có thể khép lại, nhưng điều mình cùng làm sẽ còn ở lại.</p>
          <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className={`${nutVang} mt-8`}>Xem trên fanpage</a>
        </div>
      </section>

      {/* CÁC BƯỚC HÀNH TRÌNH */}
      <section className="relative z-10 mx-auto max-w-5xl px-5 pb-28 text-center sm:px-8">
        <h2 className={`text-2xl font-bold text-slate-900 sm:text-[1.9rem] ${td}`}>Hành trình của Đội</h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6">Từ một đội phản ứng nhanh đến lực lượng nòng cốt của Hội Sinh viên — mỗi chặng đều có thêm bạn đồng hành.</p>
        <ol className="relative mt-16 grid grid-cols-5 items-start">
          <span aria-hidden="true" className="absolute top-4 right-[10%] left-[10%] h-1 rounded-full bg-gradient-to-r from-pink-200 via-violet-200 to-sky-200" />
          {buoc.map(b => (
            <li key={b.ten} className="relative flex flex-col items-center px-1">
              <Clay tron mau={b.mau} className={b.lon ? 'size-11 -mt-1.5' : 'size-8'} />
              <span className="mt-4 text-[10px] font-semibold text-slate-400 sm:text-xs">{b.moc}</span>
              <span className="mt-0.5 text-[11px] font-semibold leading-tight text-slate-600 sm:text-sm">{b.ten}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* XẾP HẠNG */}
      <section id="xep-hang" className="relative z-10 mx-auto max-w-5xl scroll-mt-6 px-5 pb-28 text-center sm:px-8">
        <h2 className={`text-2xl font-bold text-slate-900 sm:text-[1.9rem] ${td}`}>Gương mặt nổi bật <span className="text-indigo-500">tháng {Number(month.slice(5))}</span></h2>
        <p className="mt-3 text-sm">{rows.length} thành viên có điểm trong tháng</p>
        <ol className="mt-12 grid gap-4 sm:grid-cols-5">
          {rows.slice(0, 5).map((row, i) => (
            <li key={row.name} className={`relative p-5 pt-6 ${theKinh} ${row.rank === 1 ? 'sm:-translate-y-4' : ''}`}>
              {row.rank <= 3 && <MatCuoi className={`-top-4 -right-3 size-9 ${row.rank === 1 ? '' : 'hidden'}`} />}
              <Clay tron mau={['from-amber-300 to-orange-500', 'from-indigo-300 to-violet-500', 'from-pink-300 to-rose-500', 'from-sky-300 to-indigo-500', 'from-teal-300 to-sky-500'][i]} className="mx-auto size-14 text-xl font-extrabold">{nameInitial(row.name)}</Clay>
              <p className={`mt-3 text-sm font-bold text-slate-900 ${td}`}>{row.name}</p>
              <p className="text-xs">Hạng {row.rank} · <span className="font-bold text-indigo-500">{row.points} điểm</span></p>
            </li>
          ))}
        </ol>
      </section>

      {/* TRA CỨU */}
      <section id="tra-cuu" className="relative z-10 mx-auto max-w-5xl scroll-mt-6 px-5 pb-28 sm:px-8">
        <div className={`p-5 sm:p-10 ${theKinh} !rounded-[2rem]`}>
          <h2 className={`mb-8 text-center text-2xl font-bold text-slate-900 sm:text-[1.9rem] ${td}`}>Tra cứu <span className="text-indigo-500">quá trình tham gia</span></h2>
          <TraCuuThanhVien />
        </div>
      </section>

      {/* LIÊN HỆ */}
      <section id="lien-he" className="relative z-10 mx-auto grid max-w-5xl scroll-mt-6 gap-8 px-5 sm:px-8 lg:grid-cols-5">
        <div className="space-y-3 lg:col-span-3">
          <h2 className={`mb-6 text-2xl font-bold text-slate-900 sm:text-[1.9rem] ${td}`}>Câu hỏi thường gặp</h2>
          {cauHoi.map(({ hoi, dap }) => (
            <details key={hoi} className={`group px-5 ${theKinh}`}>
              <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-bold text-slate-900 [&::-webkit-details-marker]:hidden ${td}`}>{hoi}<Clay tron mau="from-indigo-300 to-violet-500" className="size-7 shrink-0 transition group-open:rotate-45"><Plus size={14} /></Clay></summary>
              <p className="pb-4 text-sm leading-6">{dap}</p>
            </details>
          ))}
        </div>
        <div className="relative lg:col-span-2">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-500 via-violet-500 to-sky-400 p-8 text-white shadow-[0_30px_60px_-24px_rgba(79,70,229,0.7)]">
            <Ngoc className="-top-5 -right-5 size-24 opacity-50" />
            <Heart aria-hidden="true" size={28} className="relative fill-white/90" />
            <p className={`relative mt-4 text-2xl font-bold leading-snug ${td}`}>Cùng góp sức<br />mùa tình nguyện tới nhé!</p>
            <p className="relative mt-3 text-sm text-white/85">Lịch phỏng vấn được thông báo theo từng đợt trên fanpage.</p>
            <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className={`${nutVang} relative mt-6`}>Nhắn fanpage</a>
            <a href={'mailto:' + EMAIL} className="relative mt-4 block text-sm font-semibold underline underline-offset-4">{EMAIL}</a>
          </div>
        </div>
      </section>

      <div className="relative z-10 mt-24 text-center">
        <Heart aria-hidden="true" className="mx-auto size-9 fill-white text-white drop-shadow-[0_8px_12px_rgba(99,102,241,0.35)]" />
        <p className={`mt-3 text-xl font-bold text-slate-900 ${td}`}>Cảm ơn bạn đã ghé thăm Đội!</p>
        <p className="mt-1 text-sm">© 2026 Đội Thanh niên Tình nguyện QNU · 170 An Dương Vương, Quy Nhơn</p>
      </div>
      <ChuyenMau hienTai="/mau/4" />
    </div>
  );
}
