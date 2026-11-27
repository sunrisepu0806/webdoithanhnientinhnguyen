import { Camera, Crown, Mic, Music, Package, Palette, PenLine, Star, Wrench } from 'lucide-react';
import { Doodle } from './_so-tay/NetVe';
import KhungSoTay, { MepSong, TieuDe, tay, td } from './_so-tay/KhungSoTay';
import { DayPhoi, SoiChi } from './_so-tay/TrangTri';
import { AnhPhongTo, HienDan } from './_so-tay/ChuyenDong';
import BanDo from './_so-tay/BanDo';
import NhatKy from './_so-tay/NhatKy';
import HoChieu from './_so-tay/HoChieu';
import BaoChi from './_so-tay/BaoChi';
import GiayChungNhan from './_so-tay/GiayChungNhan';
import { ChuNhay, DemSo, ThanhMoc, TroiTheoCuon } from './_so-tay/HieuUng';
import { cacBan, cauHoi, lyDoDongHanh } from './_trang-chu/noi-dung';
import { currentRankingMonth, firstRankingMonth, loadRanking, teamStandings } from '@/lib/bang-xep-hang';

const iconMang: Record<string, typeof Camera> = { 'Chụp ảnh': Camera, Content: PenLine, 'Kỹ thuật': Wrench, 'Thiết kế': Palette, 'Hậu cần': Package, 'MC & hoạt náo': Mic, 'Văn nghệ': Music };

export default async function TrangChu() {
  const month = currentRankingMonth() < firstRankingMonth ? firstRankingMonth : currentRankingMonth();
  const { rows } = await loadRanking(month);
  const cacTo = teamStandings(rows);
  const diemToCao = cacTo[0]?.points || 1;

  return (
    <KhungSoTay trangChu>
      {/* BẢN ĐỒ */}
      <section id="ban-do" className="scroll-mt-24 px-4 pt-2 pb-10 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 text-center">
            <p className={`text-lg text-[#4a63a8] sm:text-xl ${tay}`}>Đội Thanh Niên Tình Nguyện QNU · Kết nối sức trẻ – Lan tỏa yêu thương</p>
            <h1 className={`text-4xl leading-none font-extrabold tracking-wide text-[#1f45b5] uppercase sm:text-5xl ${td}`} style={{ textShadow: '3px 3px 0 #dbe4f8' }}><ChuNhay chu="Bản đồ tình nguyện" tre={0.1} /></h1>
            <p className={`mt-1 text-lg text-slate-600 ${tay}`}>Bấm vào từng ghim để xem tụi mình đã đi đâu, làm gì nhé!</p>
          </div>
          <BanDo chuTay={tay} chuDay={td} />
        </div>
      </section>

      <SoiChi />

      {/* VỀ CHÚNG TỚ */}
      <section id="ve-chung-to" className="scroll-mt-24 px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <TieuDe nho="Xin chào, tụi mình là…">Về chúng tớ</TieuDe>
          <HienDan className="mt-12"><TroiTheoCuon doTroi={28}>
            <figure className="relative mx-auto max-w-4xl rotate-[-1deg] rounded-md bg-white p-3 pb-16 shadow-[0_10px_20px_-10px_rgba(31,69,181,0.4)] sm:p-4 sm:pb-20">
              <span aria-hidden="true" className="absolute -top-4 left-10 h-8 w-28 -rotate-6 bg-[#c9d6f5]/90" />
              <span aria-hidden="true" className="absolute -top-4 right-10 h-8 w-28 rotate-6 bg-[#dbe4f8]/90" />
              <div className="rounded-sm"><AnhPhongTo src="/hoat-dong/team.jpg" alt="Tập thể Đội Thanh Niên Tình Nguyện QNU" chuThich="Tập thể Đội Thanh Niên Tình Nguyện QNU" className="aspect-[16/9] w-full object-cover" /></div>
              <figcaption className="absolute inset-x-4 bottom-3 flex flex-col items-center gap-0.5 text-center sm:bottom-4">
                <span className={`text-2xl text-[#1f45b5] sm:text-3xl ${tay}`}>Đội Thanh Niên Tình Nguyện QNU</span>
                <span className="text-xs text-slate-500 sm:text-sm">Thành lập 27/04/2023 từ tiền thân là Đội Phản ứng nhanh Trường Đại học Quy Nhơn · trực thuộc Hội Sinh viên Trường</span>
              </figcaption>
              <Doodle loai="tim" className="-right-5 -bottom-5 size-12 rotate-12" />
              <Doodle loai="sao" className="-top-6 -left-6 size-12 -rotate-12" />
            </figure>
          </TroiTheoCuon></HienDan>
          <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
            <HienDan huong="trai"><div className="relative rounded-2xl bg-white p-7 sm:p-9"
              style={{ backgroundImage: 'repeating-linear-gradient(transparent 0 31px, #dbe4f8 31px 32px)', backgroundPosition: '0 14px' }}>
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
              <span aria-hidden="true" className="absolute top-0 bottom-0 left-6 w-0.5 bg-[#c9d6f5] sm:left-8" />
              <div className="pl-5 sm:pl-6">
                <p className={`text-2xl leading-8 text-[#1f45b5] ${tay}`}>Giữa những ngày lên giảng đường, tụi mình dành thời gian cùng làm điều có ích cho cộng đồng.</p>
                <p className={`mt-4 text-xl leading-8 text-slate-600 ${tay}`}>Có người thích cầm máy ảnh, có người khéo chuẩn bị, có người mang tiếng cười đến buổi sinh hoạt. Mỗi người một thế mạnh, cùng góp vào tinh thần “Kết nối sức trẻ – Lan tỏa yêu thương”.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3 pl-5 sm:pl-6">
                {[['Thành lập', '27.04.2023'], ['Trực thuộc', 'Hội Sinh viên'], ['Tiền thân', 'Đội Phản ứng nhanh']].map(([nhan, gt], i) => (
                  <span key={nhan} className={`grid size-28 place-items-center px-2 rounded-full border-[3px] border-dashed border-[#1f45b5]/60 text-center leading-tight text-[#1f45b5] ${['-rotate-6', 'rotate-3', '-rotate-2'][i]}`}>
                    <span><span className="block text-[10px] font-bold tracking-wider uppercase">{nhan}</span><span className={`block text-base font-extrabold ${td}`}>{gt}</span></span>
                  </span>
                ))}
              </div>
            </div></HienDan>
            <DayPhoi chuTay={tay} anh={[
              { src: '/hoat-dong/m6-khoi-thong.jpg', chu: 'Mùa hè xanh 2026', moTa: 'Tình nguyện viên cùng khơi thông mương tại M6' },
              { src: '/anh1.jpg', chu: 'Hội thao', moTa: 'Thành viên Đội tại Hội thao Trường Đại học Quy Nhơn' },
              { src: '/hoat-dong/trung-thu-mua-lan.jpg', chu: 'Trung thu cho em', moTa: 'Múa lân trong chương trình Trung thu cho em 2025' },
            ]} />
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {lyDoDongHanh.map(({ ten, moTa }, i) => (
              <HienDan key={ten} tre={i * 0.12} className="relative rounded-2xl bg-white/70 p-6">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
                <span className={`absolute -top-5 left-6 grid size-11 place-items-center rounded-full bg-[#1f45b5] text-xl font-extrabold text-white ring-4 ring-[#ffffff] ${td}`}>{i + 1}</span>
                <p className={`mt-3 text-2xl font-extrabold text-[#1f45b5] ${td}`}>{ten}</p>
                <p className="mt-1 text-sm leading-6">{moTa}</p>
              </HienDan>
            ))}
          </div>
        </div>
      </section>

      <SoiChi />

      {/* CÁC BAN — VÉ */}
      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <TieuDe nho="Chọn một tấm vé để bắt đầu">Các ban của Đội</TieuDe>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {cacBan.map((ban, i) => (
              <HienDan key={ban.ten} huong={i === 0 ? 'trai' : 'phai'}><article className="relative grid rounded-3xl bg-white/80 sm:grid-cols-[9rem_1fr]">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
                <div className={`relative flex flex-col items-center justify-center gap-1 rounded-t-3xl p-5 text-white sm:rounded-l-3xl sm:rounded-tr-none ${i === 0 ? 'bg-[#1f45b5]' : 'bg-[#4a6fd1]'}`}>
                  <span className={`text-sm tracking-widest uppercase opacity-80 ${td}`}>Vé số</span>
                  <span className={`text-6xl leading-none font-extrabold ${td}`}>0{i + 1}</span>
                  <span aria-hidden="true" className="absolute top-0 -right-2.5 bottom-0 hidden w-5 bg-[radial-gradient(circle,#fff_6px,transparent_6.5px)] bg-[length:20px_20px] sm:block" />
                </div>
                <div className="p-6">
                  <h3 className={`text-3xl leading-none font-extrabold text-[#1f45b5] ${td}`}>{ban.ten}</h3>
                  <p className={`mt-1 text-lg text-[#1f45b5]/75 ${tay}`}>{ban.khauHieu}</p>
                  <ul className="mt-4 grid grid-cols-2 gap-2">
                    {ban.mang.map(m => {
                      const Icon = iconMang[m.ten];
                      return <li key={m.ten} className="flex items-center gap-2 rounded-xl bg-[#dbe4f8] px-3 py-2 text-sm font-semibold text-[#1f45b5]"><Icon aria-hidden="true" size={16} /> {m.ten}</li>;
                    })}
                  </ul>
                </div>
              </article></HienDan>
            ))}
          </div>
        </div>
      </section>

      <SoiChi dao />

      {/* BÁO CHÍ NÓI VỀ ĐỘI */}
      <BaoChi chuDay={td} chuTay={tay} />

      {/* NHẬT KÝ THIỆN NGUYỆN */}
      <section id="nhat-ky" className="scroll-mt-24 px-5 pt-6 pb-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <TieuDe nho="52 bài từ fanpage, 2023 – 2026">Nhật ký thiện nguyện</TieuDe>
          <HienDan tre={0.1} className="mt-10"><NhatKy chuDay={td} chuTay={tay} /></HienDan>
        </div>
      </section>


      {/* BẢNG VÀNG — TEM */}
      <section id="bang-vang" className="scroll-mt-24">
        <MepSong len mau="#1f45b5" />
        <div className="bg-[#1f45b5] px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <TieuDe toi nho={`Những bạn chăm chỉ nhất tháng ${Number(month.slice(5))}`}>Bảng vàng</TieuDe>
            <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-5">
              {rows.slice(0, 5).map((row, i) => (
                <HienDan key={row.name} huong="dau" tre={0.15 + i * 0.14}><div className={`h-full cursor-default p-2 drop-shadow-[0_10px_14px_rgba(10,20,60,0.35)] transition hover:-translate-y-1 hover:animate-[lac_.6s_ease-in-out] ${['-rotate-3', 'rotate-2', '-rotate-1', 'rotate-3', '-rotate-2'][i]}`}
                  style={{ background: 'radial-gradient(circle at 6px 6px, transparent 4px, #fff 4.5px) -6px -6px / 12px 12px' }}>
                  <div className="flex h-full flex-col items-center border-2 border-[#1f45b5]/20 bg-white p-4 text-center">
                    <span className={`text-5xl leading-none font-extrabold ${row.rank === 1 ? 'text-[#16883f]' : 'text-[#1f45b5]'} ${td}`}>#{row.rank}</span>
                    {row.rank === 1 && <Star aria-hidden="true" className="mt-1 size-5 fill-[#16883f] text-[#16883f]" />}
                    <p className={`mt-2 text-xl leading-tight font-bold text-[#1f45b5] ${td}`}>{row.name}</p>
                    <p className={`mt-1 text-base text-[#1f45b5]/75 ${tay}`}>{row.points} điểm{row.team ? ' · Tổ ' + row.team : ''}</p>
                  </div>
                </div></HienDan>
              ))}
            </div>
            <p className={`mt-8 text-center text-lg text-white/85 ${tay}`}>{rows.length} bạn đã có điểm trong tháng này — cố lên nha!</p>
            {cacTo.length > 0 && (
              <HienDan className="mt-14">
                <div className="relative mx-auto max-w-3xl rounded-3xl bg-white p-6 sm:p-8">
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
                  <Doodle loai="sao" className="-top-6 -right-4 size-11 rotate-12" />
                  <p className={`text-center text-xl text-[#1f45b5]/75 ${tay}`}>Tổ nào chăm nhất tháng {Number(month.slice(5))}?</p>
                  <h3 className={`text-center text-3xl font-extrabold tracking-wide text-[#1f45b5] uppercase ${td}`}>Thi đua giữa các tổ</h3>
                  <ol className="mt-7 space-y-4">
                    {cacTo.map((to, i) => (
                      <li key={to.team} className="grid grid-cols-[4.5rem_1fr] items-center gap-3 sm:grid-cols-[5.5rem_1fr_9rem]">
                        <span className={`flex items-center gap-1 text-2xl leading-none font-extrabold ${i === 0 ? 'text-[#16883f]' : 'text-[#1f45b5]'} ${td}`}>
                          {i === 0 &&<Crown aria-hidden="true" size={20} className="fill-[#dbe4f8]" />}Tổ {to.team}
                        </span>
                        <div className="relative h-7 rounded-full bg-[#dbe4f8]">
                          <ThanhMoc phanTram={(to.points / diemToCao) * 100} tre={0.15 + i * 0.12} className={i === 0 ? 'bg-[#16883f]' : 'bg-[#1f45b5]'} />
                          <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#1f45b5]/40 [filter:url(#net-tay)]" />
                        </div>
                        <span className={`col-span-2 text-right text-base text-slate-600 sm:col-span-1 ${tay}`}>
                          <strong className={`text-xl text-[#1f45b5] ${td}`}><DemSo den={to.points} /></strong> điểm · {to.members} bạn
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </HienDan>
            )}
          </div>
        </div>
        <MepSong mau="#1f45b5" />
      </section>

      {/* HỘ CHIẾU — TRA CỨU */}
      <section id="ho-chieu" className="scroll-mt-24 px-5 pt-16 pb-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <TieuDe nho="Mở hộ chiếu của bạn ra xem nào">Hộ chiếu tình nguyện</TieuDe>
          <HienDan className="mt-10"><HoChieu chuDay={td} chuTay={tay} /></HienDan>
        </div>
      </section>

      <SoiChi dao />

      {/* GIẤY CHỨNG NHẬN */}
      <GiayChungNhan chuDay={td} chuTay={tay} />

      {/* HỎI ĐÁP */}
      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <TieuDe nho="Bạn hỏi, tụi mình trả lời">Hỏi nhanh đáp gọn</TieuDe>
          <div className="mt-10 space-y-3">
            {cauHoi.map(({ hoi, dap }, i) => (
              <HienDan key={hoi} tre={i * 0.08}><details className="group relative rounded-2xl bg-white/70 px-5">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
                <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-xl font-bold text-[#1f45b5] [&::-webkit-details-marker]:hidden ${td}`}>
                  {hoi}<span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#1f45b5] text-white transition group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 text-sm leading-6">{dap}</p>
              </details></HienDan>
            ))}
          </div>
        </div>
      </section>

    </KhungSoTay>
  );
}
