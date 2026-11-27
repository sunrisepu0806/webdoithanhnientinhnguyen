import type { CSSProperties, ReactNode } from 'react';
import { Baloo_2, Pangolin } from 'next/font/google';
import { Heart, Mail, MapPin } from 'lucide-react';
import { BoLocNetTay, Doodle } from './NetVe';
import { HienDan, KhungChuyenDong } from './ChuyenDong';
import MenuDiDong from './MenuDiDong';
import { NutHieuUng } from './CheDoHieuUng';
import { ChuNhay, ThanhTrenCung } from './HieuUng';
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

export const menu = [['ban-do', 'Bản đồ'], ['ve-chung-to', 'Về chúng tớ'], ['nhat-ky', 'Nhật ký'], ['bang-vang', 'Bảng vàng'], ['ho-chieu', 'Hộ chiếu'], ['gcn', 'GCN']];

export function MepSong({ len = false, mau = XANH }: { len?: boolean; mau?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 40" preserveAspectRatio="none" className={`block h-5 w-full sm:h-7 ${len ? 'rotate-180' : ''}`}>
      <path d="M0 0 H1440 V18 C1380 34 1320 6 1260 20 C1200 34 1140 6 1080 20 C1020 34 960 6 900 20 C840 34 780 6 720 20 C660 34 600 6 540 20 C480 34 420 6 360 20 C300 34 240 6 180 20 C120 34 60 6 0 20 Z" fill={mau} />
    </svg>
  );
}

export function TieuDe({ nho, children, toi = false }: { nho: string; children: ReactNode; toi?: boolean }) {
  return (
    <HienDan className="relative mx-auto w-fit text-center">
      <Doodle loai="sao" className="-top-2 -left-12 size-9 -rotate-12" />
      <Doodle loai="tim" className="-right-12 bottom-0 size-9 rotate-12" />
      <p className={`text-xl ${toi ? 'text-[#dbe4f8]' : 'text-[#4a63a8]'} ${tay}`}>{nho}</p>
      <h2 className={`text-4xl leading-none font-extrabold tracking-wide uppercase sm:text-5xl ${toi ? 'text-white' : 'text-[#1f45b5]'} ${td}`} style={{ textShadow: `3px 3px 0 ${toi ? '#16883f' : '#dbe4f8'}` }}>
        {typeof children === 'string' ? <ChuNhay chu={children} tre={0.15} /> : children}
      </h2>
    </HienDan>
  );
}

// Khung chung cho trang chủ và các trang điểm đến: thanh trên cùng, nền vải, chân trang
export default function KhungSoTay({ children, trangChu = false }: { children: ReactNode; trangChu?: boolean }) {
  const lienKet = (id: string) => (trangChu ? '#' : '/#') + id;
  const mucMenu = menu.map(([id, ten]) => [trangChu ? id : '/#' + id, ten]);

  return (
    <div data-trang-mau style={giay} className="relative overflow-x-clip text-slate-700">
      <BoLocNetTay />
      <KhungChuyenDong>
        <ThanhTrenCung>
          <div className="bg-[#1f45b5]">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
              <a href={trangChu ? '#' : '/'} className={`flex min-w-0 items-center gap-2 text-white ${td}`}>
                <img src="/logo.png" alt="" className="size-9 shrink-0 rounded-full ring-2 ring-white" />
                <span className="max-w-[10.5rem] text-[15px] leading-[1.1] font-extrabold tracking-wide sm:max-w-none sm:text-xl xl:max-w-[11rem] xl:text-base 2xl:max-w-none 2xl:text-lg 2xl:whitespace-nowrap">Đội Thanh Niên Tình Nguyện QNU</span>
              </a>
              <nav className="hidden shrink-0 gap-4 xl:flex 2xl:gap-6">
                {menu.map(([id, ten]) => <a key={id} href={lienKet(id)} className={`text-[15px] font-bold tracking-wide whitespace-nowrap text-white/85 uppercase 2xl:text-base transition hover:text-white ${td}`}>{ten}</a>)}
              </nav>
              <div className="flex items-center gap-2">
                <NutHieuUng chuDay={td} />
                <MenuDiDong muc={mucMenu} chuDay={td} />
              </div>
            </div>
          </div>
          <MepSong />
        </ThanhTrenCung>

        <main>{children}</main>

        <footer>
          <MepSong len />
          <div className="bg-[#1f45b5] px-5 pt-10 pb-12 text-white/85 sm:px-8">
            <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
              <div>
                <p className={`text-2xl leading-tight font-extrabold text-white ${td}`}>Đội Thanh Niên Tình Nguyện QNU</p>
                <p className={`mt-2 text-lg ${tay}`}>Kết nối sức trẻ – Lan tỏa yêu thương</p>
              </div>
              <div className="text-sm leading-7">
                <p className={`text-lg font-bold tracking-wider text-white uppercase ${td}`}>Địa chỉ liên lạc</p>
                <p className="flex items-start gap-2"><MapPin aria-hidden="true" size={16} className="mt-1.5 shrink-0" /> Trường Đại học Quy Nhơn, 170 An Dương Vương, Quy Nhơn</p>
                <a href={'mailto:' + EMAIL} className="flex items-center gap-2 hover:text-white"><Mail aria-hidden="true" size={16} /> {EMAIL}</a>
              </div>
              <div className="text-sm leading-7">
                <p className={`text-lg font-bold tracking-wider text-white uppercase ${td}`}>Theo dõi chúng tớ</p>
                <a href={FANPAGE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white"><Heart aria-hidden="true" size={16} /> Fanpage Đội Thanh Niên Tình Nguyện QNU</a>
                <p className="mt-4 text-xs text-white/60">© 2026 Đội Thanh Niên Tình Nguyện QNU</p>
              </div>
            </div>
          </div>
        </footer>
      </KhungChuyenDong>
    </div>
  );
}
