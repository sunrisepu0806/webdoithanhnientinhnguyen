import { ArrowRight, ArrowUpRight, CalendarDays, Crown, MapPin, Megaphone, PartyPopper } from 'lucide-react';
import ChuyenMau from '../ChuyenMau';
import TraCuuThanhVien from '../../_trang-chu/TraCuuThanhVien';
import { EMAIL } from '../../_trang-chu/CacMuc';
import { FANPAGE, cacBan, cauHoi, chuongTrinhThuongNien, hoatDongKhac, lyDoDongHanh, muaHeXanh } from '../../_trang-chu/noi-dung';
import { currentRankingMonth, firstRankingMonth, loadRanking, nameInitial, teamStandings } from '@/lib/bang-xep-hang';

export const metadata = { title: 'Mẫu 2 · Năng động | Đội TNTN QNU' };

const menu = [['ve-doi', 'Về Đội'], ['hoat-dong', 'Hoạt động'], ['xep-hang', 'Xếp hạng'], ['tra-cuu', 'Tra cứu']];
const anhHoatDong = ['/hoat-dong/ho-tro-sau-bao.jpg', '/hoat-dong/chu-nhat-xanh.jpg', '/hoat-dong/teambuilding-2025.jpg'];

export default async function Mau2() {
  const month = currentRankingMonth() < firstRankingMonth ? firstRankingMonth : currentRankingMonth();
  const { rows } = await loadRanking(month);
  const topTeam = teamStandings(rows)[0];
  const sessions = rows.reduce((s, r) => s + r.teamSessions + r.departmentSessions, 0);

  return (
    <div data-trang-mau className="bg-[#07172e] pb-24 text-slate-200">
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-3 flex h-14 max-w-6xl items-center justify-between rounded-full bg-[#07172e]/70 px-3 pl-4 ring-1 ring-white/10 backdrop-blur-md sm:mx-4 lg:mx-auto">
          <a href="#" className="flex items-center gap-2.5 text-sm font-bold text-white"><img src="/logo.png" alt="" className="size-8 rounded-full bg-white" /> TNTN QNU</a>
          <nav className="hidden gap-1 text-sm md:flex">{menu.map(([id, ten]) => <a key={id} href={'#' + id} className="rounded-full px-3.5 py-2 text-slate-300 transition hover:bg-white/10 hover:text-white">{ten}</a>)}</nav>
          <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className="rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-amber-300">Tham gia</a>
        </div>
      </header>

      <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden px-5 pt-28 pb-14 sm:px-8 sm:pb-20">
        <img src="/anh4.jpg" alt="" className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07172e] via-[#07172e]/75 to-[#07172e]/30" />
        <div className="mx-auto w-full max-w-6xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur">Đội Thanh niên Tình nguyện · ĐH Quy Nhơn</p>
          <h1 className="mt-6 max-w-4xl text-[2.7rem] font-black uppercase leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
            Kết nối <span className="text-amber-400">sức trẻ.</span><br />Lan tỏa yêu thương.
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#ve-doi" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-amber-400 px-6 text-sm font-bold text-slate-950 transition hover:bg-amber-300">Khám phá Đội <ArrowRight aria-hidden="true" size={17} className="transition group-hover:translate-x-1" /></a>
            <a href="#tra-cuu" className="inline-flex min-h-12 items-center rounded-full bg-white/10 px-6 text-sm font-semibold text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-white/20">Tra cứu thành viên</a>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-white/10 bg-amber-400 py-3 text-slate-950">
        <div className="flex w-max gap-10 text-sm font-black uppercase tracking-wider motion-safe:animate-[chay-ngang_30s_linear_infinite]">
          {[...chuongTrinhThuongNien, ...chuongTrinhThuongNien].map((ct, i) => <span key={i} className="flex items-center gap-10">{ct}<span aria-hidden="true">✦</span></span>)}
        </div>
      </div>

      <section id="ve-doi" className="scroll-mt-20 px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl auto-rows-[minmax(9rem,auto)] gap-4 md:grid-cols-4">
          <div className="rounded-3xl bg-white p-7 text-slate-700 md:col-span-2 md:row-span-2">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-ink">Chúng mình là ai</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Những người bạn cùng muốn làm điều có ích.</h2>
            <p className="mt-4 leading-7">Thành lập 27/04/2023 từ tiền thân là Đội Phản ứng nhanh, Đội trực thuộc Hội Sinh viên Trường Đại học Quy Nhơn.</p>
          </div>
          <img src="/anh5.jpg" alt="Tập thể Đội" className="h-full min-h-40 w-full rounded-3xl object-cover md:col-span-2" />
          <div className="rounded-3xl bg-amber-400 p-6 text-slate-950"><p className="text-5xl font-black">2023</p><p className="mt-1 text-sm font-semibold">Năm thành lập</p></div>
          <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10"><p className="text-5xl font-black text-white">{rows.length || '—'}</p><p className="mt-1 text-sm">Thành viên có điểm tháng {Number(month.slice(5))}</p></div>
          {cacBan.map((ban, i) => {
            const Icon = i === 0 ? Megaphone : PartyPopper;
            return (
              <div key={ban.ten} className={`rounded-3xl p-7 md:col-span-2 ${i === 0 ? 'bg-sky-600' : 'bg-indigo-600'} text-white`}>
                <Icon aria-hidden="true" size={26} />
                <h3 className="mt-4 text-2xl font-black">{ban.ten}</h3>
                <p className="mt-1 text-sm text-white/80">{ban.khauHieu}</p>
                <ul className="mt-5 flex flex-wrap gap-2">{ban.mang.map(m => <li key={m.ten} className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">{m.ten}</li>)}</ul>
              </div>
            );
          })}
        </div>
      </section>

      <section id="hoat-dong" className="scroll-mt-20 px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-black uppercase tracking-tight text-white sm:text-6xl">Từ sân trường<br /><span className="text-amber-400">đến cộng đồng</span></h2>
          <article className="relative mt-10 overflow-hidden rounded-3xl">
            <img src="/hoat-dong/m6-trao-qua.jpg" alt="Trao quà đến bà con trong Mùa hè xanh 2026" className="h-[28rem] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
              <p className="flex flex-wrap gap-4 text-xs font-semibold text-amber-300"><span className="flex items-center gap-1"><CalendarDays aria-hidden="true" size={14} /> {muaHeXanh.thoiGian}</span><span className="flex items-center gap-1"><MapPin aria-hidden="true" size={14} /> {muaHeXanh.diaDiem}</span></p>
              <h3 className="mt-2 text-3xl font-black text-white sm:text-5xl">Mùa hè xanh 2026</h3>
              <p className="mt-2 max-w-xl text-sm text-slate-200">{muaHeXanh.viecDaLam.join(' · ')}.</p>
            </div>
          </article>
          <ul className="mt-4 flex snap-x gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
            {hoatDongKhac.map((hd, i) => (
              <li key={hd.ten} className="min-w-[80%] snap-start overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10 sm:min-w-[45%] md:min-w-0">
                <img src={anhHoatDong[i]} alt="" className="h-40 w-full object-cover opacity-80" />
                <div className="p-5">
                  <p className="text-xs font-bold text-amber-300">{hd.nhan} · {hd.ngay}</p>
                  <h3 className="mt-1.5 text-lg font-bold text-white">{hd.ten}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{hd.moTa}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="xep-hang" className="scroll-mt-20 px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-gradient-to-br from-[#0e2a52] to-[#07172e] p-6 ring-1 ring-white/10 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-black text-white sm:text-5xl">Bảng vàng <span className="text-amber-400">tháng {Number(month.slice(5))}</span></h2>
            <p className="text-sm">{sessions} buổi tham gia · Tổ dẫn đầu: <strong className="text-white">{topTeam ? 'Tổ ' + topTeam.team : '—'}</strong></p>
          </div>
          <ol className="mt-8 grid gap-3 sm:grid-cols-5">
            {rows.slice(0, 5).map((row, i) => (
              <li key={row.name} className={`relative rounded-2xl p-5 ${i === 0 ? 'bg-amber-400 text-slate-950 sm:col-span-2 sm:row-span-2' : 'bg-white/5 ring-1 ring-white/10'}`}>
                {i === 0 && <Crown aria-hidden="true" className="mb-3 size-8" />}
                <span className={`grid size-10 place-items-center rounded-full font-black ${i === 0 ? 'bg-slate-950 text-amber-400' : 'bg-white/10 text-white'}`}>{nameInitial(row.name)}</span>
                <p className={`mt-3 font-bold ${i === 0 ? 'text-2xl' : 'text-white'}`}>{row.name}</p>
                <p className={`text-sm ${i === 0 ? 'text-slate-800' : ''}`}>Hạng {row.rank} · {row.points} điểm</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="tra-cuu" className="scroll-mt-20 px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-white p-5 text-slate-700 sm:p-10">
          <h2 className="mb-8 text-center text-3xl font-black text-slate-950 sm:text-4xl">Tra cứu thành viên</h2>
          <TraCuuThanhVien />
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-black uppercase leading-none text-white sm:text-5xl">Đến để góp sức.<br /><span className="text-amber-400">Ở lại vì có nhau.</span></h2>
            <ul className="mt-8 space-y-4">{lyDoDongHanh.map((l, i) => <li key={l.ten} className="flex gap-4"><span className="text-2xl font-black text-amber-400">0{i + 1}</span><span><span className="block font-bold text-white">{l.ten}</span><span className="text-sm">{l.moTa}</span></span></li>)}</ul>
          </div>
          <div className="space-y-2">
            {cauHoi.map(({ hoi, dap }) => (
              <details key={hoi} className="group rounded-2xl bg-white/5 px-5 ring-1 ring-white/10 open:bg-white/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-white [&::-webkit-details-marker]:hidden">{hoi}<span className="text-amber-400 transition group-open:rotate-45">+</span></summary>
                <p className="pb-4 text-sm leading-6">{dap}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-16 flex max-w-6xl flex-col items-start gap-6 rounded-[2rem] bg-amber-400 p-8 text-slate-950 sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <p className="text-3xl font-black uppercase leading-tight sm:text-4xl">Mùa tình nguyện tới,<br />có bạn chứ?</p>
          <div className="flex flex-col gap-2 text-sm font-bold">
            <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-white">Nhắn fanpage <ArrowUpRight aria-hidden="true" size={16} /></a>
            <a href={'mailto:' + EMAIL} className="px-2 underline underline-offset-4">{EMAIL}</a>
          </div>
        </div>
      </section>
      <ChuyenMau hienTai="/mau/2" />
    </div>
  );
}
