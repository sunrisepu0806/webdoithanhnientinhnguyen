import type { CSSProperties, ReactNode } from 'react';
import { Baloo_2, Pangolin } from 'next/font/google';
import { Heart, LogIn, Mail, MapPin } from 'lucide-react';
import { BoLocNetTay } from './NetVe';
import { HienDan, KhungChuyenDong } from './ChuyenDong';
import MenuChinh from './MenuChinh';
import MenuDiDong from './MenuDiDong';
import { NutHieuUng } from './CheDoHieuUng';
import { ThanhTrenCung } from './HieuUng';
import { EMAIL, FANPAGE } from '../_trang-chu/noi-dung';

const baloo = Baloo_2({ subsets: ['latin', 'vietnamese'], weight: ['600', '700', '800'] });
const pangolin = Pangolin({ subsets: ['latin', 'vietnamese'], weight: '400' });
export const td = baloo.className;
export const tay = pangolin.className;

export const XANH = '#1f45b5';
export const XANH_LA = '#16883f';
export const NEN_GIAY = '#ffffff';

// Nền giấy trắng kẻ ô xanh lá
const giay: CSSProperties = {
  backgroundColor: NEN_GIAY,
  backgroundImage: [
    'linear-gradient(rgba(22,136,63,0.06) 1px, transparent 1px)',
    'linear-gradient(90deg, rgba(22,136,63,0.06) 1px, transparent 1px)',
  ].join(', '),
  backgroundSize: '28px 28px',
};

export const menu = [['bando', 'Bản đồ'], ['vedoi', 'Về Đội'], ['nhatky', 'Nhật ký'], ['bangvang', 'Bảng vàng']];

// Khu thành viên (đăng nhập): luôn có khi chạy trên máy; web thật bật bằng NEXT_PUBLIC_MEMBER_AREA=on
export const CO_KHU_THANH_VIEN = process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_MEMBER_AREA === 'on';

export function MepSong({ len = false, mau = XANH }: { len?: boolean; mau?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 40" preserveAspectRatio="none" className={`block h-5 w-full sm:h-7 ${len ? 'rotate-180' : ''}`}>
      <path d="M0 0 H1440 V18 C1380 34 1320 6 1260 20 C1200 34 1140 6 1080 20 C1020 34 960 6 900 20 C840 34 780 6 720 20 C660 34 600 6 540 20 C480 34 420 6 360 20 C300 34 240 6 180 20 C120 34 60 6 0 20 Z" fill={mau} />
    </svg>
  );
}

// Tiêu đề mục. Dòng phụ (nho) chỉ dùng khi có thông tin thật, không dùng câu chào.
export function TieuDe({ nho, children, toi = false }: { nho?: string; children: ReactNode; toi?: boolean }) {
  return (
    <HienDan className="mx-auto w-fit text-center">
      <h2 className={`text-4xl leading-[1.15] font-extrabold sm:text-5xl ${toi ? 'text-white' : 'text-[#1f45b5]'} ${td}`}>{children}</h2>
      {nho && <p className={`mt-1 text-xl ${toi ? 'text-[#dbe4f8]' : 'text-[#4a63a8]'} ${tay}`}>{nho}</p>}
    </HienDan>
  );
}

// Khung chung cho trang chủ và các trang điểm đến: thanh trên cùng, nền vải, chân trang
export default function KhungSoTay({ children, trangChu = false }: { children: ReactNode; trangChu?: boolean }) {
  const mucMenu = menu.map(([id, ten]) => [trangChu ? id : '/#' + id, ten]);

  return (
    <div data-trang-mau style={giay} className="relative overflow-x-clip text-slate-700">
      <a href="#noidung" className="fixed top-2 left-2 z-[60] -translate-y-20 rounded-xl bg-white px-4 py-2.5 font-bold text-[#1f45b5] shadow-lg ring-2 ring-[#1f45b5] focus:translate-y-0">Bỏ qua tới nội dung</a>
      <BoLocNetTay />
      <KhungChuyenDong>
        <ThanhTrenCung>
          <div className="bg-[#1f45b5]">
            <div className="mx-auto flex h-16 max-w-6xl 2xl:max-w-[1720px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-8">
              <a href={trangChu ? '#' : '/'} className={`flex min-h-11 min-w-0 items-center gap-2 text-white ${td}`}>
                <img src="/logo-192.webp" alt="" className="size-9 shrink-0 rounded-full ring-2 ring-white" />
                <span className="text-sm leading-[1.15] font-extrabold whitespace-nowrap sm:text-xl sm:tracking-wide xl:text-lg">Đội Thanh Niên <br className="sm:hidden" />Tình Nguyện QNU</span>
              </a>
              <MenuChinh muc={menu} trangChu={trangChu} chuDay={td} />
              <div className="flex shrink-0 items-center gap-2">
                <NutHieuUng chuDay={td} />
                {CO_KHU_THANH_VIEN && <a href="/dang-nhap" aria-label="Đăng nhập khu thành viên" className={`inline-flex size-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-white text-base font-bold whitespace-nowrap text-[#1f45b5] transition-colors hover:bg-[#dbe4f8] sm:h-10 sm:w-auto sm:px-4 ${td}`}>
                  <LogIn aria-hidden="true" size={20} /><span className="hidden sm:inline">Đăng nhập</span>
                </a>}
                <MenuDiDong muc={mucMenu} chuDay={td} />
              </div>
            </div>
          </div>
          <MepSong />
        </ThanhTrenCung>

        <main id="noidung" tabIndex={-1} className="scroll-mt-24 outline-none">{children}</main>

        <footer>
          <MepSong len />
          <div className="bg-[#1f45b5] px-5 pt-10 pb-12 text-white/85 sm:px-8">
            <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3 xl:px-10 2xl:max-w-[1720px] 2xl:px-20">
              <div>
                <p className={`text-2xl leading-tight font-extrabold text-white ${td}`}>Đội Thanh Niên Tình Nguyện QNU</p>
                <p className={`mt-2 text-lg ${tay}`}>Kết nối sức trẻ – Lan tỏa yêu thương</p>
              </div>
              <div className="text-sm leading-7">
                <p className={`text-lg font-bold text-white ${td}`}>Địa chỉ liên lạc</p>
                <p className="flex items-start gap-2"><MapPin aria-hidden="true" size={16} className="mt-1.5 shrink-0" /> Trường Đại học Quy Nhơn, 170 An Dương Vương, Quy Nhơn</p>
                <a href={'mailto:' + EMAIL} className="flex min-h-11 items-center gap-2 hover:text-white md:min-h-0"><Mail aria-hidden="true" size={16} /> {EMAIL}</a>
              </div>
              <div className="text-sm leading-7">
                <p className={`text-lg font-bold text-white ${td}`}>Theo dõi tụi mình</p>
                <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-white md:min-h-0"><Heart aria-hidden="true" size={16} /> Fanpage Đội Thanh Niên Tình Nguyện QNU</a>
                <p className="mt-4 text-xs text-white/85">© 2026 Đội Thanh Niên Tình Nguyện QNU</p>
              </div>
            </div>
          </div>
        </footer>
      </KhungChuyenDong>
    </div>
  );
}
