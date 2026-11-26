import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ArrowRight, ArrowUpRight, Building2, CalendarDays, Camera, CheckCircle2, ChevronLeft, ChevronRight, Crown, Flag, Gamepad2,
  HandHeart, Leaf, Mail, MapPin, Medal, Megaphone, MessageCircle, Mic, Music, Package, Palette, PartyPopper, PenLine, Plus, Users, Waves, Wrench, Zap,
} from 'lucide-react';
import RankingList from './RankingList';
import TraCuuThanhVien from './TraCuuThanhVien';
import { nameInitial, teamStandings, type RankedRow } from '@/lib/bang-xep-hang';
import {
  FANPAGE, cacBan, cauHoi, chuongTrinhThuongNien, hoatDongKhac, huongHoatDong, lyDoDongHanh, muaHeXanh, thongTinDoi,
} from './noi-dung';

export const EMAIL = 'doitntnqnu2023@gmail.com';

function TieuDe({ so, nhan, children, moTa, toi = false, giua = false }: { so: string; nhan: string; children: ReactNode; moTa?: string; toi?: boolean; giua?: boolean }) {
  return (
    <div className={giua ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}>
      <p className={`text-xs font-bold uppercase tracking-[0.2em] ${toi ? 'text-sky-300' : 'text-sky-600'}`}>
        <span className="tabular-nums">{so}</span> <span className="opacity-50">/</span> {nhan}
      </p>
      <h2 className={`mt-3 text-[1.9rem] font-extrabold leading-[1.15] tracking-tight text-balance sm:text-4xl ${toi ? 'text-white' : 'text-ink'}`}>{children}</h2>
      {moTa && <p className={`mt-4 text-base leading-7 ${toi ? 'text-sky-100/85' : 'text-muted-ink'}`}>{moTa}</p>}
    </div>
  );
}

const khungMuc = 'scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:scroll-mt-16 lg:px-10';

/* 01 — GIỚI THIỆU */
const iconHuong = [Building2, HandHeart, Users];
export function MucGioiThieu() {
  return (
    <section id="gioi-thieu" aria-label="Giới thiệu" className={`${khungMuc} bg-sky-50/60`}>
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <TieuDe so="01" nhan="Chúng mình là ai" moTa="Giữa những ngày lên giảng đường, chúng mình dành thời gian cùng làm điều có ích cho cộng đồng. Đội là nơi những người bạn gặp nhau, nhận một phần việc và học cách quan tâm từ những điều nhỏ nhất.">
              Những người bạn cùng muốn làm <span className="text-brand-ink">điều có ích.</span>
            </TieuDe>
            <dl className="mt-8 grid grid-cols-2 gap-3">
              {thongTinDoi.map(({ nhan, giaTri }) => (
                <div key={nhan} className="rounded-2xl border border-white bg-white/80 p-4 shadow-sm shadow-sky-900/5 backdrop-blur">
                  <dt className="text-xs font-semibold text-muted-ink">{nhan}</dt>
                  <dd className="mt-1 text-sm font-bold leading-snug text-ink sm:text-base">{giaTri}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-sky-900/20 ring-8 ring-white">
              <img src="/anh5.jpg" alt="Tập thể Đội Thanh niên Tình nguyện QNU" className="size-full object-cover" />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 rounded-2xl bg-white/95 p-4 shadow-xl shadow-sky-900/10 backdrop-blur sm:left-auto sm:-right-4 sm:w-72">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-600">Phương châm</p>
              <p className="mt-1 text-lg font-extrabold leading-snug text-ink">Kết nối sức trẻ – Lan tỏa yêu thương</p>
            </div>
          </div>
        </div>

        <ul className="mt-16 grid gap-4 md:grid-cols-3">
          {huongHoatDong.map(({ ten, moTa }, index) => {
            const Icon = iconHuong[index];
            return (
              <li key={ten} className="group rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-900/10">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-sky-100 text-brand-strong transition group-hover:bg-brand-strong group-hover:text-white"><Icon aria-hidden="true" size={22} /></span>
                  <span className="text-4xl font-black text-sky-100 tabular-nums">0{index + 1}</span>
                </div>
                <p className="mt-5 text-lg font-bold text-ink">{ten}</p>
                <p className="mt-2 text-sm leading-6 text-muted-ink">{moTa}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* 02 — CÁC BAN */
const iconMang: Record<string, typeof Camera> = { 'Chụp ảnh': Camera, Content: PenLine, 'Kỹ thuật': Wrench, 'Thiết kế': Palette, 'Hậu cần': Package, 'MC & hoạt náo': Mic, 'Văn nghệ': Music };
const mauBan = {
  sky: { dau: 'from-[#155baa] via-[#126dc8] to-[#38a0f5]', icon: 'bg-sky-50 text-brand-strong', Icon: Megaphone },
  rose: { dau: 'from-[#312e81] via-[#4338ca] to-[#6366f1]', icon: 'bg-indigo-50 text-indigo-700', Icon: PartyPopper },
};
export function MucCacBan() {
  return (
    <section id="cac-ban" aria-label="Các ban" className={`${khungMuc} bg-white`}>
      <div className="mx-auto max-w-7xl">
        <TieuDe so="02" nhan="Các ban của Đội" moTa="Bạn thích kể chuyện, sáng tạo hay tổ chức một ngày vui? Mỗi người một thế mạnh, cùng làm nên việc tốt.">
          Tìm phần việc khiến bạn <span className="text-brand-ink">muốn bắt đầu.</span>
        </TieuDe>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {cacBan.map(ban => {
            const mau = mauBan[ban.mau];
            return (
              <article key={ban.ten} className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-lg shadow-slate-900/5">
                <header className={`relative overflow-hidden bg-gradient-to-br ${mau.dau} px-7 py-8 text-white`}>
                  <span aria-hidden="true" className="absolute -top-14 -right-10 size-48 rounded-full bg-white/10" />
                  <mau.Icon aria-hidden="true" size={28} className="relative" />
                  <h3 className="relative mt-4 text-2xl font-extrabold tracking-tight">{ban.ten}</h3>
                  <p className="relative mt-1 font-semibold text-white/90">{ban.khauHieu}</p>
                  <p className="relative mt-3 max-w-md text-sm leading-6 text-white/80">{ban.moTa}</p>
                </header>
                <ul className="grid gap-px bg-slate-100 sm:grid-cols-2">
                  {ban.mang.map(mang => {
                    const Icon = iconMang[mang.ten];
                    return (
                      <li key={mang.ten} className="flex gap-3 bg-white p-5 transition hover:bg-slate-50">
                        <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${mau.icon}`}><Icon aria-hidden="true" size={18} /></span>
                        <span>
                          <span className="block font-bold text-ink">{mang.ten}</span>
                          <span className="mt-0.5 block text-sm leading-6 text-muted-ink">{mang.moTa}</span>
                        </span>
                      </li>
                    );
                  })}
                  {ban.mang.length % 2 === 1 && <li aria-hidden="true" className="hidden bg-white sm:block" />}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 03 — HOẠT ĐỘNG */
const iconHoatDong = [Waves, Leaf, Gamepad2];
export function MucHoatDong() {
  return (
    <section id="hoat-dong" aria-label="Hoạt động" className={`${khungMuc} relative overflow-hidden bg-[#0d2f5a]`}>
      <span aria-hidden="true" className="pointer-events-none absolute -top-40 -left-40 size-[40rem] rounded-full bg-sky-500/20 blur-3xl" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 size-[36rem] rounded-full bg-indigo-500/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <TieuDe toi so="03" nhan="Hoạt động nổi bật" moTa="Mùa hè góp sức cùng bà con, Trung thu mang tiếng cười đến các em, ngày giáp Tết gửi một lời hỏi thăm — và cả những ngày bình thường cũng đầy ý nghĩa.">
          Từ sân trường <span className="text-sky-300">đến cộng đồng.</span>
        </TieuDe>

        <article className="mt-12 grid overflow-hidden rounded-[2rem] bg-white/5 ring-1 ring-white/10 backdrop-blur lg:grid-cols-2">
          <div className="relative min-h-72 lg:min-h-full">
            <img src="/hoat-dong/m6-trao-qua.jpg" alt="Trao quà đến bà con trong Mùa hè xanh 2026" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d2f5a] via-[#0d2f5a]/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0d2f5a]/60" />
            <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-amber-950 shadow"><Flag aria-hidden="true" size={13} /> Chiến dịch tiêu biểu</span>
          </div>
          <div className="p-7 text-white sm:p-10">
            <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Mùa hè xanh 2026</h3>
            <p className="mt-2 text-lg font-semibold text-sky-200">Có một mùa hè, mình lớn lên cùng nhau.</p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/15"><CalendarDays aria-hidden="true" size={13} /> {muaHeXanh.thoiGian}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/15"><MapPin aria-hidden="true" size={13} /> {muaHeXanh.diaDiem}</span>
            </div>
            <ul className="mt-7 space-y-3">
              {muaHeXanh.viecDaLam.map(viec => (
                <li key={viec} className="flex gap-3 text-sm leading-6 text-sky-50"><CheckCircle2 aria-hidden="true" size={19} className="mt-0.5 shrink-0 text-emerald-300" /> {viec}</li>
              ))}
            </ul>
            <p className="mt-7 border-l-2 border-sky-300/60 pl-4 text-sm italic leading-6 text-sky-100/80">Một chuyến đi có thể khép lại. Những người mình gặp và điều mình cùng làm sẽ còn ở lại.</p>
          </div>
        </article>

        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {hoatDongKhac.map((hd, index) => {
            const Icon = iconHoatDong[index];
            return (
              <li key={hd.ten} className="group flex flex-col rounded-3xl bg-white p-6 shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between gap-3">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${hd.mau}`}><Icon aria-hidden="true" size={13} /> {hd.nhan}</span>
                  <span className="text-xs font-semibold tabular-nums text-muted-ink">{hd.ngay}</span>
                </div>
                <p className="mt-5 text-lg font-bold leading-snug text-ink">{hd.ten}</p>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted-ink">{hd.moTa}</p>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-body-ink"><MapPin aria-hidden="true" size={13} /> {hd.noi}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-col gap-5 rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold text-white">Chương trình thường niên</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {chuongTrinhThuongNien.map(ct => <li key={ct} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-sky-100 ring-1 ring-white/15">{ct}</li>)}
            </ul>
          </div>
          <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full bg-white px-5 text-sm font-semibold text-[#0d2f5a] shadow transition hover:bg-sky-50 lg:self-auto">
            Xem nhật ký trên fanpage <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* 04 — BẢNG XẾP HẠNG */
const podiumStyles = {
  1: { ring: 'ring-amber-300', avatar: 'from-amber-100 to-amber-300 text-amber-900', badge: 'bg-gradient-to-br from-amber-300 to-amber-500 text-amber-950', bar: 'h-32 sm:h-40 from-amber-200/80 via-amber-100 to-white border-amber-200', label: 'text-amber-700' },
  2: { ring: 'ring-slate-300', avatar: 'from-slate-100 to-slate-300 text-slate-700', badge: 'bg-gradient-to-br from-slate-200 to-slate-400 text-slate-900', bar: 'h-24 sm:h-30 from-slate-200/80 via-slate-100 to-white border-slate-200', label: 'text-slate-600' },
  3: { ring: 'ring-orange-300', avatar: 'from-orange-100 to-orange-300 text-orange-900', badge: 'bg-gradient-to-br from-orange-200 to-orange-400 text-orange-950', bar: 'h-18 sm:h-22 from-orange-200/80 via-orange-100 to-white border-orange-200', label: 'text-orange-700' },
} as const;

export function MucBangXepHang({ rows, failed, month, previous, next }: { rows: RankedRow[]; failed: boolean; month: string; previous: string | null; next: string | null }) {
  const [year, number] = month.split('-');
  const podium = rows.slice(0, 3);
  const podiumOrder = podium.length === 3 ? [podium[1], podium[0], podium[2]] : podium;
  const teams = teamStandings(rows);
  const bestTeam = teams[0]?.points || 1;
  const totalPoints = rows.reduce((sum, row) => sum + row.points, 0);
  const totalSessions = rows.reduce((sum, row) => sum + row.teamSessions + row.departmentSessions, 0);
  const monthNav = 'grid size-11 shrink-0 place-items-center rounded-full border border-sky-100 bg-white text-brand-strong shadow-sm transition hover:border-sky-200 hover:bg-sky-50';

  return (
    <section id="bang-xep-hang" aria-label="Bảng xếp hạng tháng" className={`${khungMuc} relative overflow-hidden bg-[linear-gradient(180deg,#eef6ff,#f8fbff_45%,#fff)]`}>
      <span aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-sky-200/40 blur-3xl" />
      <div className="relative mx-auto max-w-4xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <TieuDe so="04" nhan="Vinh danh thành viên" moTa="Xếp theo tổng điểm trong tháng. Cùng điểm sẽ đồng hạng.">
            Bảng xếp hạng <span className="bg-gradient-to-r from-brand-strong to-sky-500 bg-clip-text text-transparent">tháng {Number(number)}</span>
          </TieuDe>
          <nav aria-label="Chọn tháng" className="flex items-center gap-2">
            {previous
              ? <Link href={'/?thang=' + previous + '#bang-xep-hang'} scroll={false} aria-label="Tháng trước" className={monthNav}><ChevronLeft size={20} /></Link>
              : <span aria-hidden="true" className={monthNav + ' pointer-events-none opacity-40'}><ChevronLeft size={20} /></span>}
            <span className="min-w-28 rounded-full border border-sky-100 bg-white px-4 py-2.5 text-center text-sm font-bold text-ink shadow-sm">Tháng {Number(number)}/{year}</span>
            {next
              ? <Link href={'/?thang=' + next + '#bang-xep-hang'} scroll={false} aria-label="Tháng sau" className={monthNav}><ChevronRight size={20} /></Link>
              : <span aria-hidden="true" className={monthNav + ' pointer-events-none opacity-40'}><ChevronRight size={20} /></span>}
          </nav>
        </div>

        {rows.length ? <>
          <dl className="mt-10 grid grid-cols-3 gap-3">
            {[['Thành viên', rows.length], ['Buổi tham gia', totalSessions], ['Tổng điểm', totalPoints]].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white bg-white/80 px-4 py-3 shadow-sm shadow-sky-900/5 backdrop-blur">
                <dt className="text-xs font-medium text-muted-ink">{label}</dt>
                <dd className="mt-1 text-2xl font-extrabold tabular-nums text-ink">{value.toLocaleString('vi-VN')}</dd>
              </div>
            ))}
          </dl>

          <ol aria-label="Ba vị trí dẫn đầu" className="mt-12 grid grid-cols-3 items-end gap-2 sm:gap-5">
            {podiumOrder.map(row => {
              const style = podiumStyles[Math.min(row.rank, 3) as 1 | 2 | 3];
              return (
                <li key={row.name + row.rank} className="flex min-w-0 flex-col items-center text-center">
                  {row.rank === 1 && <Crown aria-hidden="true" className="mb-1 size-8 fill-amber-300 text-amber-500 drop-shadow motion-safe:animate-bounce" />}
                  <div className={`relative grid size-14 place-items-center rounded-full bg-gradient-to-br text-xl font-extrabold shadow-lg ring-4 sm:size-20 sm:text-2xl ${style.avatar} ${style.ring}`}>
                    {nameInitial(row.name)}
                    <span className={`absolute -right-1 -bottom-1 grid size-6 place-items-center rounded-full text-xs font-black shadow ring-2 ring-white sm:size-7 sm:text-sm ${style.badge}`}>{row.rank}</span>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm font-bold leading-snug text-ink sm:text-base">{row.name}</p>
                  <p className="text-xs text-muted-ink">{row.team ? 'Tổ ' + row.team : ' '}</p>
                  <div className={`mt-3 flex w-full flex-col items-center rounded-t-2xl border border-b-0 bg-gradient-to-b pt-3 ${style.bar}`}>
                    <span className="text-2xl font-black tabular-nums text-ink sm:text-3xl">{row.points}</span>
                    <span className={`flex items-center gap-1 text-xs font-semibold ${style.label}`}><Medal aria-hidden="true" size={13} /> điểm</span>
                  </div>
                </li>
              );
            })}
          </ol>

          {teams.length > 1 && (
            <div className="mt-10 rounded-3xl border border-sky-100 bg-white p-5 shadow-sm shadow-sky-900/5 sm:p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink"><Users aria-hidden="true" size={19} className="text-brand-ink" /> Thi đua giữa các tổ</h3>
              <ol className="mt-5 space-y-3">
                {teams.map((team, index) => (
                  <li key={team.team} className="grid grid-cols-[3.5rem_1fr_auto] items-center gap-3 text-sm">
                    <span className="font-bold text-ink">Tổ {team.team}</span>
                    <span className="h-3 overflow-hidden rounded-full bg-sky-50">
                      <span style={{ width: (team.points / bestTeam) * 100 + '%' }}
                        className={`block h-full rounded-full ${index === 0 ? 'bg-gradient-to-r from-amber-300 to-amber-500' : 'bg-gradient-to-r from-sky-300 to-brand-ink'}`} />
                    </span>
                    <span className="text-right tabular-nums text-muted-ink"><strong className="text-ink">{team.points}</strong> điểm · {team.members} người</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <RankingList rows={rows} title={`Tháng ${number}/${year}`} initialLimit={10} />
        </> : (
          <div className="mt-10 rounded-3xl border border-dashed border-sky-200 bg-white/70 px-6 py-14 text-center">
            <p className="text-lg font-bold text-ink">{failed ? 'Chưa tải được bảng xếp hạng' : 'Chưa có lượt tham gia trong tháng này'}</p>
            <p className="mt-2 text-sm text-muted-ink">{failed ? 'Vui lòng tải lại trang sau ít phút.' : 'Bảng sẽ cập nhật khi có điểm danh hoạt động.'}</p>
          </div>
        )}
      </div>
    </section>
  );
}

/* 05 — TRA CỨU */
export function MucTraCuu() {
  return (
    <section id="tra-cuu" aria-label="Tra cứu thành viên" className={`${khungMuc} relative overflow-hidden bg-white`}>
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(#0284c7 1.5px, transparent 1.5px)', backgroundSize: '28px 28px' }} />
      <div className="relative mx-auto max-w-5xl">
        <TieuDe giua so="05" nhan="Dành cho thành viên" moTa="Nhập mã số sinh viên để xem số buổi, điểm, lịch sử tham gia và tải báo cáo hoạt động.">
          Tra cứu <span className="text-brand-ink">quá trình tham gia.</span>
        </TieuDe>
        <div className="mt-10"><TraCuuThanhVien /></div>
      </div>
    </section>
  );
}

/* 06 — LIÊN HỆ */
export function MucLienHe() {
  return (
    <section id="lien-he" aria-label="Liên hệ" className={`${khungMuc} bg-sky-50/60`}>
      <div className="mx-auto max-w-7xl">
        <TieuDe so="06" nhan="Vì sao đồng hành cùng Đội" moTa="Một buổi chuẩn bị, một lần chung nhóm, một chuyến đi — những cuộc gặp giản dị có thể trở thành phần đáng nhớ của tuổi sinh viên.">
          Đến để góp sức. <span className="text-brand-ink">Ở lại vì có nhau.</span>
        </TieuDe>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {lyDoDongHanh.map(({ ten, moTa }, index) => (
            <li key={ten} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-50 to-white p-6 ring-1 ring-sky-100">
              <span aria-hidden="true" className="absolute -top-4 -right-1 text-8xl font-black text-sky-100/80 tabular-nums">{index + 1}</span>
              <p className="relative text-lg font-bold text-ink">{ten}</p>
              <p className="relative mt-2 text-sm leading-6 text-muted-ink">{moTa}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="text-2xl font-extrabold tracking-tight text-ink">Câu hỏi thường gặp</h3>
            <div className="mt-6 divide-y divide-slate-100 rounded-3xl border border-slate-100 bg-white">
              {cauHoi.map(({ hoi, dap }, index) => (
                <details key={hoi} open={index === 0} className="group px-5 sm:px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {hoi}
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sky-50 text-brand-strong transition group-open:rotate-45 group-open:bg-brand-strong group-open:text-white"><Plus aria-hidden="true" size={16} /></span>
                  </summary>
                  <p className="-mt-1 pb-5 text-sm leading-6 text-muted-ink">{dap}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(140deg,#155baa,#126dc8_55%,#38a0f5)] p-7 text-white shadow-xl shadow-sky-900/20 sm:p-9 lg:sticky lg:top-24">
              <span aria-hidden="true" className="absolute -top-16 -right-16 size-56 rounded-full bg-white/10" />
              <Zap aria-hidden="true" size={26} className="relative text-amber-300" />
              <p className="relative mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">Hành trình của Đội mong có thêm dấu chân bạn.</p>
              <p className="relative mt-3 text-sm leading-6 text-sky-100">Lịch phỏng vấn được thông báo theo từng đợt trên fanpage. Muốn đồng hành hoặc hỗ trợ một chương trình? Cứ nhắn cho Đội.</p>
              <div className="relative mt-7 space-y-3">
                <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between gap-3 rounded-2xl bg-white px-5 font-semibold text-brand-strong shadow transition hover:bg-sky-50">
                  <span className="flex items-center gap-2.5"><MessageCircle aria-hidden="true" size={18} /> Nhắn tin qua fanpage</span><ArrowRight aria-hidden="true" size={17} />
                </a>
                <a href={'mailto:' + EMAIL} className="flex min-h-12 items-center gap-2.5 rounded-2xl bg-white/10 px-5 text-sm font-semibold ring-1 ring-white/25 transition hover:bg-white/20">
                  <Mail aria-hidden="true" size={18} className="shrink-0" /> <span className="truncate">{EMAIL}</span>
                </a>
                <p className="flex items-center gap-2.5 px-1 pt-1 text-sm text-sky-100"><MapPin aria-hidden="true" size={16} className="shrink-0" /> 170 An Dương Vương, Quy Nhơn</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
