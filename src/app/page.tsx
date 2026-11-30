import { ArrowUpRight, Award, BookUser, Camera, Crown, Mic, Music, Package, Palette, PenLine, Star, Wrench } from 'lucide-react';
import KhungSoTay, { MepSong, TieuDe, tay, td } from './_so-tay/KhungSoTay';
import { SoiChi } from './_so-tay/TrangTri';
import { AnhPhongTo, HienDan } from './_so-tay/ChuyenDong';
import BanDo from './_so-tay/BanDo';
import NhatKy from './_so-tay/NhatKy';
import HoChieu from './_so-tay/HoChieu';
import GiayChungNhan from './_so-tay/GiayChungNhan';
import BanChapHanh from './_so-tay/BanChapHanh';
import ChuongTab from './_so-tay/ChuongTab';
import KeChuyen from './_so-tay/KeChuyen';
import { DemSo, ThanhMoc } from './_so-tay/HieuUng';
import { FANPAGE, cacBan, cauHoi } from './_trang-chu/noi-dung';
import { currentRankingMonth, firstRankingMonth, loadRanking, teamStandings } from '@/lib/bang-xep-hang';

const iconMang: Record<string, typeof Camera> = { 'Chụp ảnh': Camera, Content: PenLine, 'Kỹ thuật': Wrench, 'Thiết kế': Palette, 'Hậu cần': Package, 'MC & hoạt náo': Mic, 'Văn nghệ': Music };

const VienTay = ({ bo = 'rounded-2xl' }: { bo?: string }) => <span aria-hidden="true" className={`pointer-events-none absolute inset-0 border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)] ${bo}`} />;

export default async function TrangChu() {
  const month = currentRankingMonth() < firstRankingMonth ? firstRankingMonth : currentRankingMonth();
  const { rows } = await loadRanking(month);
  const cacTo = teamStandings(rows);
  const diemToCao = cacTo[0]?.points || 1;
  const thang = Number(month.slice(5));

  // ---- Chương "Về Đội" ----
  const cacBanCuaDoi = (
    <div className="grid gap-6 lg:grid-cols-2">
      {cacBan.map((ban, i) => {
        const IconBan = iconMang[ban.mang[0].ten];
        return (
        <HienDan key={ban.ten} tre={i * 0.06}><article className="relative grid rounded-3xl bg-white/80 sm:grid-cols-[7rem_1fr]">
          <VienTay bo="rounded-3xl" />
          <div className={`relative flex flex-col items-center justify-center gap-1 rounded-t-3xl p-5 text-white sm:rounded-l-3xl sm:rounded-tr-none bg-[#1f45b5]`}>
            <IconBan aria-hidden="true" size={40} strokeWidth={1.5} />
            <span aria-hidden="true" className="absolute top-0 -right-2.5 bottom-0 hidden w-5 bg-[radial-gradient(circle,#fff_6px,transparent_6.5px)] bg-[length:20px_20px] sm:block" />
          </div>
          <div className="p-6">
            <h3 className={`text-3xl leading-none font-extrabold text-[#1f45b5] ${td}`}>{ban.ten}</h3>
            <p className={`mt-1 text-lg text-[#4a63a8] ${tay}`}>{ban.khauHieu}</p>
            <p className="mt-3 text-base leading-7 text-slate-700">{ban.moTa}</p>
            <ul className="mt-5 space-y-4">
              {ban.mang.map(m => {
                const Icon = iconMang[m.ten];
                return (
                  <li key={m.ten} className="flex items-start gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#dbe4f8] text-[#1f45b5]"><Icon aria-hidden="true" size={18} /></span>
                    <span>
                      <span className={`block text-lg leading-tight font-bold text-[#1f45b5] ${td}`}>{m.ten}</span>
                      <span className="block text-sm leading-6 text-slate-600">{m.moTa}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </article></HienDan>
        );
      })}
    </div>
  );

  return (
    <KhungSoTay trangChu>
      {/* BẢN ĐỒ */}
      <section id="bando" className="scroll-mt-20 px-4 pt-1 pb-8 sm:px-6">
        <div className="mx-auto max-w-7xl 2xl:max-w-[1720px]">
          <div className="mb-4 flex flex-col gap-4 text-center thap:mb-2 lg:flex-row lg:items-end lg:justify-between lg:text-left">
            <div>
              <h1 className={`pt-1 text-4xl leading-[1.15] font-extrabold text-[#1f45b5] sm:text-5xl thap:pt-0 thap:text-4xl ${td}`}>Bản đồ tình nguyện</h1>
              <p className={`mt-1 text-lg text-balance text-slate-600 thap:mt-0 thap:text-base ${tay}`}>Đội Thanh Niên Tình Nguyện QNU · bấm vào từng ghim để xem tụi mình đã đi đâu, làm gì</p>
            </div>
            <nav aria-label="Lối tắt tra cứu" className={`flex shrink-0 justify-center gap-2 sm:gap-3 ${td}`}>
              <a href="#hochieu" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1f45b5] px-4 text-base font-bold whitespace-nowrap text-white transition-colors hover:bg-[#17368f] sm:px-5">
                <BookUser aria-hidden="true" size={18} /> Mở hộ chiếu
              </a>
              <a href="#gcn" className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-[#1f45b5] bg-white px-4 text-base font-bold whitespace-nowrap text-[#1f45b5] transition-colors hover:bg-[#f4f7fd] sm:px-5">
                <Award aria-hidden="true" size={18} /> Tra cứu GCN
              </a>
            </nav>
          </div>
          <BanDo chuTay={tay} chuDay={td} />
          {/* Hộ chiếu nổi ở góc khi cuộn (chỉ màn hình đủ rộng để không che nội dung) */}
          <a href="#hochieu" aria-label="Mở hộ chiếu tình nguyện" className={`group fixed bottom-6 left-3 z-40 hidden w-16 -rotate-6 transition-transform hover:rotate-0 xl:block ${td}`}>
            <span className="block aspect-[3/4] rounded-lg bg-[#1f45b5] p-1.5 shadow-lg ring-2 ring-white">
              <span className="flex h-full flex-col items-center justify-center gap-1 rounded-sm border border-white/40 text-center">
                <img src="/logo-192.webp" alt="" className="size-7 rounded-full" />
                <span className="text-[11px] leading-none font-extrabold text-white">Hộ chiếu</span>
              </span>
            </span>
            <span aria-hidden="true" className="absolute -top-2 left-3 h-4 w-10 rotate-6 bg-[#dbe4f8]/90" />
          </a>
        </div>
      </section>

      <SoiChi />

      {/* VỀ ĐỘI: Giới thiệu · Ban điều hành · Các ban */}
      <section id="vedoi" className="scroll-mt-20 px-5 pt-2 pb-16 sm:px-8">
        <div className="mx-auto max-w-6xl 2xl:max-w-[1300px] min-[102rem]:max-w-[1440px]">
          <TieuDe>Về Đội</TieuDe>
          <div className="mt-6">
            <ChuongTab chuDay={td} tabs={[
              { id: 'vechungto', ten: 'Câu chuyện của Đội', noiDung: <KeChuyen chuDay={td} chuTay={tay} /> },
              { id: 'bch', ten: 'Ban điều hành', noiDung: <BanChapHanh chuDay={td} chuTay={tay} /> },
              { id: 'cacban', ten: 'Các ban', noiDung: cacBanCuaDoi },
            ]} />
          </div>
        </div>
      </section>

      <SoiChi dao />

      {/* NHẬT KÝ THIỆN NGUYỆN */}
      <section id="nhatky" className="scroll-mt-20 px-5 pt-2 pb-16 sm:px-8">
        <div className="mx-auto max-w-6xl 2xl:max-w-[1300px] min-[102rem]:max-w-[1440px]">
          <TieuDe nho="52 bài từ fanpage, 2023 – 2026">Nhật ký thiện nguyện</TieuDe>
          <HienDan tre={0.1} className="mt-8"><NhatKy chuDay={td} chuTay={tay} /></HienDan>
        </div>
      </section>

      {/* BẢNG VÀNG: tem top 5 bên trái, thi đua tổ bên phải */}
      <section id="bangvang" className="scroll-mt-20">
        <MepSong len mau="#1f45b5" />
        <div className="bg-[#1f45b5] px-5 py-12 sm:px-8">
          <div className="mx-auto max-w-6xl 2xl:max-w-[1300px] min-[102rem]:max-w-[1440px]">
            <TieuDe toi nho={`Những bạn chăm chỉ nhất tháng ${thang}`}>Bảng vàng</TieuDe>
            <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {rows.slice(0, 5).map((row, i) => (
                    <HienDan key={row.name} tre={0.15 + i * 0.12} className={i === 0 ? 'col-span-2 sm:col-span-1' : ''}><div className={`h-full cursor-default p-2 drop-shadow-[0_8px_12px_rgba(15,23,42,0.25)] ${['-rotate-3', 'rotate-2', '-rotate-1', 'rotate-3', '-rotate-2'][i]}`}
                      style={{ background: 'radial-gradient(circle at 6px 6px, transparent 4px, #fff 4.5px) -6px -6px / 12px 12px' }}>
                      <div className="flex h-full flex-col items-center border-2 border-[#1f45b5]/20 bg-white p-3 text-center">
                        <span className={`text-4xl leading-none font-extrabold ${row.rank === 1 ? 'text-[#16883f]' : 'text-[#1f45b5]'} ${td}`}>#{row.rank}</span>
                        {row.rank === 1 && <Star aria-hidden="true" className="mt-1 size-4 fill-[#16883f] text-[#16883f]" />}
                        <p className={`mt-1.5 text-lg leading-tight font-bold text-[#1f45b5] ${td}`}>{row.name}</p>
                        <p className={`mt-0.5 text-sm text-[#4a63a8] ${tay}`}>{row.points} điểm{row.team ? ' · Tổ ' + row.team : ''}</p>
                      </div>
                    </div></HienDan>
                  ))}
                  <p className={`col-span-2 self-center text-center text-lg leading-6 text-white/85 sm:col-span-1 ${tay}`}>{rows.length} bạn đã có điểm tháng này</p>
                </div>
              </div>
              {cacTo.length > 0 && (
                <HienDan>
                  <div className="relative rounded-3xl bg-white p-6">
                    <VienTay bo="rounded-3xl" />
                    <p className={`text-center text-lg text-[#4a63a8] ${tay}`}>Tổ nào chăm nhất tháng {thang}?</p>
                    <h3 className={`text-center text-2xl font-extrabold text-[#1f45b5] ${td}`}>Thi đua giữa các tổ</h3>
                    <ol className="mt-5 space-y-3">
                      {cacTo.map((to, i) => (
                        <li key={to.team} className="grid grid-cols-[4.5rem_1fr] items-center gap-3 sm:grid-cols-[5rem_1fr_8.5rem]">
                          <span className={`flex items-center gap-1 text-xl leading-none font-extrabold ${i === 0 ? 'text-[#16883f]' : 'text-[#1f45b5]'} ${td}`}>
                            {i === 0 && <Crown aria-hidden="true" size={18} className="fill-[#dbe4f8]" />}Tổ {to.team}
                          </span>
                          <div className="relative h-6 rounded-full bg-[#dbe4f8]">
                            <ThanhMoc phanTram={(to.points / diemToCao) * 100} tre={0.15 + i * 0.12} className={i === 0 ? 'bg-[#16883f]' : 'bg-[#1f45b5]'} />
                            <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#1f45b5]/40 [filter:url(#net-tay)]" />
                          </div>
                          <span className={`col-span-2 text-right text-sm text-slate-600 sm:col-span-1 ${tay}`}>
                            <strong className={`text-lg text-[#1f45b5] ${td}`}><DemSo den={to.points} /></strong> điểm · {to.members} bạn
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </HienDan>
              )}
            </div>
          </div>
        </div>
        <MepSong mau="#1f45b5" />
      </section>

      {/* TRA CỨU: Hộ chiếu · Giấy chứng nhận */}
      <section id="tracuu" className="scroll-mt-20 px-5 pt-10 pb-16 sm:px-8">
        <div className="mx-auto max-w-6xl 2xl:max-w-[1300px] min-[102rem]:max-w-[1440px]">
          <TieuDe nho="Hộ chiếu tình nguyện và giấy chứng nhận của bạn">Tra cứu</TieuDe>
          <div className="mt-6">
            <ChuongTab chuDay={td} tabs={[
              { id: 'hochieu', ten: 'Hộ chiếu', noiDung: <HoChieu chuDay={td} chuTay={tay} /> },
              { id: 'gcn', ten: 'Giấy chứng nhận', noiDung: <GiayChungNhan chuDay={td} chuTay={tay} /> },
            ]} />
          </div>
        </div>
      </section>

      <SoiChi dao />

      {/* HỎI ĐÁP */}
      <section className="px-5 pt-2 pb-16 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <TieuDe>Hỏi nhanh đáp gọn</TieuDe>
          <div className="mt-8 space-y-3">
            {cauHoi.map(({ hoi, dap }, i) => (
              <HienDan key={hoi} tre={i * 0.08}><details className="group relative rounded-2xl border-2 border-[#1f45b5]/25 bg-white px-5 transition open:border-[#1f45b5]">
                <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-xl font-bold text-[#1f45b5] [&::-webkit-details-marker]:hidden ${td}`}>
                  {hoi}<span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#1f45b5] text-white transition group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 text-sm leading-6">{dap}</p>
              </details></HienDan>
            ))}
          </div>
        </div>
      </section>

      {/* LỜI MỜI */}
      <section aria-labelledby="loi-moi" className="px-5 pt-4 pb-20 sm:px-8">
        <HienDan className="mx-auto grid max-w-5xl items-center gap-8 rounded-3xl bg-[#dff3e4] p-6 sm:p-10 md:grid-cols-[1fr_1.1fr] md:gap-12">
          <div>
            <h2 id="loi-moi" className={`text-3xl leading-[1.15] font-extrabold text-balance text-[#1f45b5] sm:text-4xl ${td}`}>Chuyến đi tới, có bạn chứ?</h2>
            <p className="mt-3 text-lg leading-8 text-slate-700">Bạn chụp ảnh, dẫn trò chơi, văn nghệ hay lo hậu cần đều có phần việc để góp sức. Nhắn fanpage để Đội hướng dẫn bạn.</p>
            <div className={`mt-6 flex flex-wrap gap-3 ${td}`}>
              <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1f45b5] px-6 text-lg font-bold text-white transition-colors hover:bg-[#17368f]">
                Nhắn fanpage <ArrowUpRight aria-hidden="true" size={18} />
              </a>
              <a href="#cacban" className="inline-flex h-12 items-center rounded-full border-2 border-[#1f45b5] px-6 text-lg font-bold text-[#1f45b5] transition-colors hover:bg-white">Xem các ban</a>
            </div>
          </div>
          <figure className="relative rotate-[1.5deg] rounded-sm bg-white p-2.5 shadow-[0_14px_26px_-14px_rgba(15,23,42,0.3)]">
            <span aria-hidden="true" className="absolute -top-3.5 left-1/2 z-10 h-7 w-28 -translate-x-1/2 -rotate-2 bg-[#c9d6f5]" />
            <AnhPhongTo src="/hoat-dong/team.jpg" alt="Các thành viên Đội Thanh Niên Tình Nguyện QNU chụp ảnh tập thể" className="aspect-[3/2] w-full object-cover" />
          </figure>
        </HienDan>
      </section>
    </KhungSoTay>
  );
}
