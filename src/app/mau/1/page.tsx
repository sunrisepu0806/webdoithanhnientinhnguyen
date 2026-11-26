import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ChuyenMau from '../ChuyenMau';
import TraCuuThanhVien from '../../_trang-chu/TraCuuThanhVien';
import { EMAIL } from '../../_trang-chu/CacMuc';
import { FANPAGE, cacBan, cauHoi, hoatDongKhac, huongHoatDong, muaHeXanh } from '../../_trang-chu/noi-dung';
import { currentRankingMonth, firstRankingMonth, loadRanking } from '@/lib/bang-xep-hang';

export const metadata = { title: 'Mẫu 1 · Tối giản | Đội TNTN QNU' };

const menu = [['ve-doi', 'Về Đội'], ['cac-ban', 'Các ban'], ['hoat-dong', 'Hoạt động'], ['xep-hang', 'Xếp hạng'], ['tra-cuu', 'Tra cứu'], ['lien-he', 'Liên hệ']];

function Muc({ id, so, ten, children }: { id: string; so: string; ten: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-slate-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p className="text-sm font-medium text-slate-400 lg:sticky lg:top-24"><span className="tabular-nums text-brand-ink">{so}</span> — {ten}</p>
        </div>
        <div className="lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}

export default async function Mau1() {
  const month = currentRankingMonth() < firstRankingMonth ? firstRankingMonth : currentRankingMonth();
  const { rows } = await loadRanking(month);

  return (
    <div data-trang-mau className="bg-white pb-24 text-slate-700">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#" className="flex items-center gap-2.5 font-bold text-slate-900">
            <img src="/logo.png" alt="" className="size-8 rounded-full" /> <span className="text-sm">Đội TNTN QNU</span>
          </a>
          <nav className="hidden gap-6 text-sm md:flex">
            {menu.map(([id, ten]) => <a key={id} href={'#' + id} className="text-slate-500 transition hover:text-slate-900">{ten}</a>)}
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 pt-16 pb-12 sm:px-8 sm:pt-24">
        <p className="text-sm font-medium text-brand-ink">Đội Thanh niên Tình nguyện · Trường Đại học Quy Nhơn</p>
        <h1 className="mt-6 max-w-4xl text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.03em] text-slate-900 sm:text-7xl">
          Kết nối sức trẻ.<br /><span className="font-light text-slate-400">Lan tỏa yêu thương.</span>
        </h1>
        <div className="mt-10 flex flex-col gap-6 border-t border-slate-200 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-base leading-7">Những người bạn cùng làm điều có ích — chuẩn bị một món quà, mang niềm vui đến các em, góp sức sau cơn bão.</p>
          <a href="#tra-cuu" className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
            Tra cứu thành viên <ArrowRight aria-hidden="true" size={16} className="transition group-hover:translate-x-1" />
          </a>
        </div>
      </section>
      <figure className="mx-auto max-w-6xl px-5 sm:px-8">
        <img src="/anh4.jpg" alt="Đội tại chiến dịch Mùa hè xanh 2026" className="aspect-[21/9] w-full rounded-sm object-cover" />
        <figcaption className="mt-3 flex justify-between text-xs text-slate-400"><span>Mùa hè xanh 2026 · Thôn M6, Bình Hiệp</span><span>Thành lập 27.04.2023</span></figcaption>
      </figure>

      <div className="mt-20">
        <Muc id="ve-doi" so="01" ten="Về Đội">
          <p className="text-2xl font-medium leading-relaxed tracking-tight text-slate-900 sm:text-3xl">
            Tiền thân là Đội Phản ứng nhanh, Đội trực thuộc Hội Sinh viên Trường Đại học Quy Nhơn — nơi mỗi người nhận một phần việc và học cách quan tâm từ những điều nhỏ nhất.
          </p>
          <dl className="mt-12 grid gap-8 sm:grid-cols-3">
            {huongHoatDong.map(({ ten, moTa }, i) => (
              <div key={ten}>
                <dt className="text-sm font-semibold text-slate-900"><span className="mr-2 text-slate-300 tabular-nums">0{i + 1}</span>{ten}</dt>
                <dd className="mt-2 text-sm leading-6">{moTa}</dd>
              </div>
            ))}
          </dl>
        </Muc>

        <Muc id="cac-ban" so="02" ten="Các ban">
          <div className="grid gap-12 sm:grid-cols-2">
            {cacBan.map(ban => (
              <div key={ban.ten}>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{ban.ten}</h2>
                <p className="mt-2 text-sm">{ban.khauHieu}</p>
                <ul className="mt-6 divide-y divide-slate-100 border-y border-slate-100">
                  {ban.mang.map(m => (
                    <li key={m.ten} className="grid grid-cols-[7rem_1fr] gap-4 py-3.5 text-sm">
                      <span className="font-semibold text-slate-900">{m.ten}</span><span className="text-slate-500">{m.moTa}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Muc>

        <Muc id="hoat-dong" so="03" ten="Hoạt động">
          <div className="grid gap-8 sm:grid-cols-2">
            <img src="/hoat-dong/m6-khoi-thong.jpg" alt="Tình nguyện viên cùng khơi thông mương tại M6" className="aspect-[4/3] w-full rounded-sm object-cover" />
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-brand-ink">{muaHeXanh.thoiGian} · {muaHeXanh.diaDiem}</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Mùa hè xanh 2026</h2>
              <ul className="mt-5 space-y-2 text-sm leading-6">{muaHeXanh.viecDaLam.map(v => <li key={v}>— {v}</li>)}</ul>
            </div>
          </div>
          <ol className="mt-14 border-t border-slate-200">
            {hoatDongKhac.map(hd => (
              <li key={hd.ten} className="grid gap-2 border-b border-slate-200 py-6 sm:grid-cols-[9rem_1fr_9rem] sm:gap-6">
                <span className="text-sm tabular-nums text-slate-400">{hd.ngay}</span>
                <span><span className="block text-lg font-semibold text-slate-900">{hd.ten}</span><span className="mt-1 block text-sm leading-6">{hd.moTa}</span></span>
                <span className="text-sm text-slate-400 sm:text-right">{hd.noi}</span>
              </li>
            ))}
          </ol>
          <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-brand-ink">Nhật ký trên fanpage <ArrowUpRight aria-hidden="true" size={15} /></a>
        </Muc>

        <Muc id="xep-hang" so="04" ten={`Xếp hạng tháng ${Number(month.slice(5))}`}>
          {rows.length ? <>
            <ol className="divide-y divide-slate-100">
              {rows.slice(0, 5).map(row => (
                <li key={row.name} className="flex items-baseline gap-6 py-4">
                  <span className="w-12 text-4xl font-light tabular-nums text-slate-300">{String(row.rank).padStart(2, '0')}</span>
                  <span className="flex-1"><span className="block text-lg font-semibold text-slate-900">{row.name}</span><span className="text-sm text-slate-400">{row.team ? 'Tổ ' + row.team : ''}</span></span>
                  <span className="text-2xl font-semibold tabular-nums text-slate-900">{row.points}<span className="ml-1 text-sm font-normal text-slate-400">điểm</span></span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-slate-400">{rows.length} thành viên có điểm trong tháng.</p>
          </> : <p>Chưa có dữ liệu xếp hạng.</p>}
        </Muc>

        <Muc id="tra-cuu" so="05" ten="Tra cứu"><TraCuuThanhVien /></Muc>

        <Muc id="lien-he" so="06" ten="Liên hệ">
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {cauHoi.map(({ hoi, dap }) => (
              <details key={hoi} className="group py-5">
                <summary className="flex cursor-pointer list-none justify-between gap-4 text-lg font-medium text-slate-900 [&::-webkit-details-marker]:hidden">{hoi}<span className="text-slate-300 transition group-open:rotate-45">+</span></summary>
                <p className="mt-3 max-w-2xl text-sm leading-6">{dap}</p>
              </details>
            ))}
          </div>
          <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-3xl font-semibold tracking-tight text-slate-900">Cùng Đội góp sức nhé.</p>
            <div className="flex flex-wrap gap-3 text-sm font-semibold">
              <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className="rounded-full bg-slate-900 px-5 py-3 text-white hover:bg-slate-700">Nhắn fanpage</a>
              <a href={'mailto:' + EMAIL} className="rounded-full border border-slate-300 px-5 py-3 text-slate-900 hover:border-slate-900">{EMAIL}</a>
            </div>
          </div>
        </Muc>
      </div>
      <footer className="mx-auto max-w-6xl border-t border-slate-200 px-5 pt-8 text-xs text-slate-400 sm:px-8">© 2026 Đội Thanh niên Tình nguyện QNU · 170 An Dương Vương, Quy Nhơn</footer>
      <ChuyenMau hienTai="/mau/1" />
    </div>
  );
}
