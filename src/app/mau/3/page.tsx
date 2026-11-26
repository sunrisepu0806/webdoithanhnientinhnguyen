import { ArrowRight, Camera, CheckCircle2, Heart, Leaf, Medal, MessageCircle, Mic, Music, Package, Palette, PenLine, Sun, Wrench } from 'lucide-react';
import ChuyenMau from '../ChuyenMau';
import TraCuuThanhVien from '../../_trang-chu/TraCuuThanhVien';
import { EMAIL } from '../../_trang-chu/CacMuc';
import { FANPAGE, cacBan, cauHoi, hoatDongKhac, huongHoatDong, muaHeXanh, thongTinDoi } from '../../_trang-chu/noi-dung';
import { currentRankingMonth, firstRankingMonth, loadRanking, nameInitial } from '@/lib/bang-xep-hang';

export const metadata = { title: 'Mẫu 3 · Xanh tình nguyện | Đội TNTN QNU' };

const menu = [['ve-doi', 'Về Đội'], ['cac-ban', 'Các ban'], ['hanh-trinh', 'Hành trình'], ['xep-hang', 'Xếp hạng'], ['tra-cuu', 'Tra cứu']];
const iconMang: Record<string, typeof Camera> = { 'Chụp ảnh': Camera, Content: PenLine, 'Kỹ thuật': Wrench, 'Thiết kế': Palette, 'Hậu cần': Package, 'MC & hoạt náo': Mic, 'Văn nghệ': Music };
const huyChuong = ['bg-amber-300', 'bg-slate-300', 'bg-orange-300'];

function Song({ tren, duoi }: { tren: string; duoi: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className="block h-8 w-full sm:h-12" style={{ background: tren }}>
      <path d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z" fill={duoi} />
    </svg>
  );
}

export default async function Mau3() {
  const month = currentRankingMonth() < firstRankingMonth ? firstRankingMonth : currentRankingMonth();
  const { rows } = await loadRanking(month);

  return (
    <div data-trang-mau className="bg-[#fbfaf4] pb-24 text-stone-700">
      <header className="sticky top-0 z-50 bg-[#fbfaf4]/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#" className="flex items-center gap-2.5"><img src="/logo.png" alt="" className="size-9 rounded-full" /><span className="text-sm font-extrabold text-emerald-900">Đội TNTN QNU</span></a>
          <nav className="hidden gap-1 text-sm font-semibold md:flex">{menu.map(([id, ten]) => <a key={id} href={'#' + id} className="rounded-full px-3.5 py-2 text-stone-600 transition hover:bg-emerald-100 hover:text-emerald-900">{ten}</a>)}</nav>
          <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-700">Làm quen</a>
        </div>
      </header>

      <section className="relative overflow-hidden px-5 pt-12 pb-20 text-center sm:px-8 sm:pt-16">
        <span aria-hidden="true" className="absolute -top-24 -left-24 size-80 rounded-full bg-emerald-200/50 blur-3xl" />
        <span aria-hidden="true" className="absolute top-20 -right-24 size-80 rounded-full bg-sky-200/60 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-emerald-700 shadow-sm ring-1 ring-emerald-100"><Leaf aria-hidden="true" size={14} /> Đội Thanh niên Tình nguyện QNU</p>
          <h1 className="mt-6 text-[2.4rem] font-extrabold leading-[1.1] tracking-tight text-emerald-950 sm:text-6xl">
            Có những ngày tuổi trẻ <span className="relative whitespace-nowrap text-emerald-600">đáng nhớ<svg aria-hidden="true" viewBox="0 0 200 12" className="absolute -bottom-2 left-0 w-full"><path d="M2 9 C50 2, 150 2, 198 8" stroke="#fbbf24" strokeWidth="4" fill="none" strokeLinecap="round" /></svg></span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8">vì mình đã làm điều có ích cùng nhau. Kết nối sức trẻ — lan tỏa yêu thương.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#ve-doi" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-emerald-600 px-6 font-bold text-white shadow-lg shadow-emerald-700/20 transition hover:bg-emerald-700">Làm quen với Đội <ArrowRight aria-hidden="true" size={17} className="transition group-hover:translate-x-1" /></a>
            <a href="#tra-cuu" className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-bold text-emerald-800 shadow-sm ring-1 ring-emerald-200 transition hover:bg-emerald-50">Tra cứu điểm</a>
          </div>
        </div>
        <div className="relative mx-auto mt-14 flex max-w-4xl items-center justify-center">
          {[['/anh1.jpg', '-rotate-6 translate-y-4', 'Hội thao'], ['/anh4.jpg', 'z-10 scale-110', 'Mùa hè xanh 2026'], ['/anh2.jpg', 'rotate-6 translate-y-4', 'Tổng kết Hội thao']].map(([src, cls, chu]) => (
            <figure key={src} className={`-mx-4 w-1/3 rounded-2xl bg-white p-2 pb-3 shadow-xl shadow-stone-900/10 transition hover:z-20 hover:rotate-0 sm:-mx-6 ${cls}`}>
              <img src={src} alt={chu} className="aspect-[4/3] w-full rounded-xl object-cover" />
              <figcaption className="mt-2 text-xs font-bold text-stone-500 sm:text-sm">{chu}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Song tren="#fbfaf4" duoi="#ecfdf5" />
      <section id="ve-doi" className="scroll-mt-16 bg-emerald-50 px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">Chúng mình là ai?</h2>
          <ul className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {thongTinDoi.map(({ nhan, giaTri }) => <li key={nhan} className="rounded-3xl bg-white p-5 text-center shadow-sm"><p className="text-xs font-bold uppercase tracking-wider text-emerald-600">{nhan}</p><p className="mt-2 font-bold text-emerald-950">{giaTri}</p></li>)}
          </ul>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {huongHoatDong.map(({ ten, moTa }, i) => (
              <li key={ten} className="rounded-3xl bg-white p-6 shadow-sm">
                <span className={`grid size-12 place-items-center rounded-full ${['bg-sky-100 text-sky-700', 'bg-rose-100 text-rose-600', 'bg-amber-100 text-amber-700'][i]}`}>{[<Sun key="s" size={22} />, <Heart key="h" size={22} />, <Leaf key="l" size={22} />][i]}</span>
                <p className="mt-4 text-lg font-bold text-emerald-950">{ten}</p><p className="mt-1 text-sm leading-6">{moTa}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Song tren="#ecfdf5" duoi="#fbfaf4" />

      <section id="cac-ban" className="scroll-mt-16 px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">Bạn hợp với ban nào?</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {cacBan.map((ban, i) => (
              <article key={ban.ten} className={`rounded-[2rem] p-7 ring-2 ${i === 0 ? 'bg-sky-50 ring-sky-100' : 'bg-amber-50 ring-amber-100'}`}>
                <h3 className="text-2xl font-extrabold text-emerald-950">{ban.ten}</h3>
                <p className="mt-1 font-semibold text-stone-500">{ban.khauHieu}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {ban.mang.map(m => {
                    const Icon = iconMang[m.ten];
                    return <li key={m.ten} className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm"><span className={`grid size-10 shrink-0 place-items-center rounded-full ${i === 0 ? 'bg-sky-100 text-sky-700' : 'bg-amber-100 text-amber-700'}`}><Icon aria-hidden="true" size={18} /></span><span><span className="block font-bold text-emerald-950">{m.ten}</span><span className="text-sm leading-5">{m.moTa}</span></span></li>;
                  })}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="hanh-trinh" className="scroll-mt-16 px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">Hành trình đã qua</h2>
          <ol className="relative mt-12 space-y-8 border-l-4 border-dashed border-emerald-200 pl-8">
            <li className="relative">
              <span className="absolute top-1 -left-[46px] grid size-8 place-items-center rounded-full bg-emerald-600 text-white ring-4 ring-[#fbfaf4]"><Sun aria-hidden="true" size={16} /></span>
              <div className="overflow-hidden rounded-3xl bg-white shadow-md">
                <img src="/hoat-dong/m6-khoi-thong.jpg" alt="Tình nguyện viên cùng khơi thông mương tại M6" className="h-52 w-full object-cover" />
                <div className="p-6">
                  <p className="text-sm font-bold text-emerald-600">{muaHeXanh.thoiGian} · {muaHeXanh.diaDiem}</p>
                  <h3 className="mt-1 text-2xl font-extrabold text-emerald-950">Mùa hè xanh 2026</h3>
                  <ul className="mt-4 space-y-2">{muaHeXanh.viecDaLam.map(v => <li key={v} className="flex gap-2 text-sm"><CheckCircle2 aria-hidden="true" size={18} className="shrink-0 text-emerald-500" />{v}</li>)}</ul>
                </div>
              </div>
            </li>
            {hoatDongKhac.map(hd => (
              <li key={hd.ten} className="relative">
                <span className="absolute top-5 -left-[42px] size-5 rounded-full bg-amber-400 ring-4 ring-[#fbfaf4]" />
                <div className="rounded-3xl bg-white p-6 shadow-sm">
                  <p className="text-sm font-bold text-stone-400">{hd.ngay} · {hd.noi}</p>
                  <h3 className="mt-1 text-lg font-extrabold text-emerald-950">{hd.ten}</h3>
                  <p className="mt-1 text-sm leading-6">{hd.moTa}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Song tren="#fbfaf4" duoi="#065f46" />
      <section id="xep-hang" className="scroll-mt-16 bg-emerald-800 px-5 py-16 text-emerald-50 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Medal aria-hidden="true" className="mx-auto size-10 text-amber-300" />
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Gương mặt tích cực tháng {Number(month.slice(5))}</h2>
          <ol className="mt-10 grid gap-3 sm:grid-cols-5">
            {rows.slice(0, 5).map((row, i) => (
              <li key={row.name} className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/15">
                <span className={`mx-auto grid size-14 place-items-center rounded-full text-xl font-extrabold text-emerald-950 ${huyChuong[i] ?? 'bg-emerald-100'}`}>{nameInitial(row.name)}</span>
                <p className="mt-3 text-sm font-bold text-white">{row.name}</p>
                <p className="text-xs text-emerald-200">Hạng {row.rank} · {row.points} điểm</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Song tren="#065f46" duoi="#fbfaf4" />

      <section id="tra-cuu" className="scroll-mt-16 px-5 py-16 sm:px-8">
        <h2 className="mb-10 text-center text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">Tra cứu điểm của bạn</h2>
        <TraCuuThanhVien />
      </section>

      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">Bạn hỏi, Đội trả lời</h2>
          <div className="mt-10 space-y-4">
            {cauHoi.map(({ hoi, dap }) => (
              <div key={hoi} className="space-y-2">
                <p className="ml-auto w-fit max-w-[85%] rounded-3xl rounded-br-md bg-emerald-600 px-5 py-3 text-sm font-semibold text-white">{hoi}</p>
                <p className="w-fit max-w-[85%] rounded-3xl rounded-bl-md bg-white px-5 py-3 text-sm leading-6 shadow-sm">{dap}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 rounded-[2rem] bg-amber-100 p-8 text-center">
            <p className="text-2xl font-extrabold text-emerald-950">Còn điều gì muốn hỏi?</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700"><MessageCircle aria-hidden="true" size={17} /> Nhắn fanpage</a>
              <a href={'mailto:' + EMAIL} className="rounded-full bg-white px-5 py-3 text-sm font-bold text-emerald-800 shadow-sm">{EMAIL}</a>
            </div>
          </div>
        </div>
      </section>
      <ChuyenMau hienTai="/mau/3" />
    </div>
  );
}
