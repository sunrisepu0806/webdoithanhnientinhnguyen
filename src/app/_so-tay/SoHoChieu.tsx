'use client';

import { useRef, useState, useSyncExternalStore, type ReactNode, type TouchEvent } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight, List, Search } from 'lucide-react';
import { useBatHieuUng } from './CheDoHieuUng';

export type BanGhi = { date: string; shift: string; name: string; type: string; units: number; points: number };

const MAU_DAU = ['#1f45b5', '#2f5fd0', '#17368f', '#3a5fc8', '#1f45b5', '#2a4fa8'];
const LOAI = ['Tất cả', 'Hoạt động Đội', 'Công việc mảng'];
const MOI_LAN = 30; // số dòng mỗi lần "Xem thêm" ở dạng danh sách
const MAT = '[backface-visibility:hidden] [-webkit-backface-visibility:hidden]';

// Cỡ màn hình: hộ chiếu chỉ hiện sau khi tra cứu nên phía máy chủ luôn là false
function useManHinh(dieuKien: string) {
  return useSyncExternalStore(
    bao => {
      const m = window.matchMedia(dieuKien);
      m.addEventListener('change', bao);
      return () => m.removeEventListener('change', bao);
    },
    () => window.matchMedia(dieuKien).matches,
    () => false,
  );
}

const laMang = (bg: BanGhi) => bg.type === 'Công việc mảng';
const ngayGon = (d: string) => (d ? d.split('-').reverse().join('.') : 'Chưa ghi ngày');
const boDau = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();
// Công việc mảng không tính điểm theo lượt nên ghi số buổi
const giaTri = (bg: BanGhi) => (laMang(bg) ? `${bg.units} buổi` : `+${bg.points}`);

// Con dấu tròn cho mỗi lượt tham gia
function ConDau({ bg, i, chuDay }: { bg: BanGhi; i: number; chuDay: string }) {
  const mau = MAU_DAU[i % MAU_DAU.length];
  return (
    <li title={bg.name} className="relative grid aspect-square min-h-0 place-items-center rounded-full text-center" style={{ color: mau, rotate: `${[-12, 8, -4, 14, -9, 5][i % 6]}deg` }}>
      <span aria-hidden="true" className="absolute inset-0 rounded-full border-[3px] [filter:url(#net-tay)]" style={{ borderColor: mau }} />
      <span aria-hidden="true" className="absolute inset-[5%] rounded-full border border-dashed opacity-60" style={{ borderColor: mau }} />
      <span className="relative flex w-[78%] min-w-0 flex-col items-center">
        <span className="max-w-[80%] truncate text-[11px] leading-4 font-bold">{laMang(bg) ? 'Mảng' : 'Đội'}{bg.shift && ` · ${bg.shift}`}</span>
        <span className={`line-clamp-3 text-xs leading-tight font-extrabold break-words sm:text-sm sm:leading-tight ${chuDay}`}>{bg.name}</span>
        <span className="mt-0.5 max-w-full truncate text-[11px] leading-4 font-semibold">{ngayGon(bg.date)}</span>
        <span className={`text-base leading-none font-extrabold ${chuDay}`}>{giaTri(bg)}</span>
      </span>
    </li>
  );
}

// Bìa hộ chiếu, dùng cho cả lúc chưa tra cứu lẫn lúc lật mở
export function BiaHoChieu({ chuDay, chuTay, nho = false }: { chuDay: string; chuTay: string; nho?: boolean }) {
  return (
    <div className={`relative flex size-full flex-col items-center justify-center rounded-3xl bg-[#1f45b5] text-center text-white ${nho ? 'gap-2.5 p-6' : 'gap-4 p-8'}`}>
      <span aria-hidden="true" className="absolute inset-3 rounded-xl border-2 border-sky-300/40" />
      <p className={`tracking-[0.3em] text-sky-200 uppercase ${nho ? 'text-base' : 'text-lg'} ${chuDay}`}>Hộ chiếu</p>
      <img src="/logo-192.webp" loading="lazy" alt="" className={`rounded-full ring-4 ring-sky-300/50 ${nho ? 'size-20' : 'size-24'}`} />
      <p className={`leading-[1.15] font-extrabold uppercase ${nho ? 'text-2xl' : 'text-3xl'} ${chuDay}`}>Tình nguyện</p>
      <p className={`text-base text-balance text-sky-200 ${nho ? 'leading-5' : ''} ${chuTay}`}>Mỗi hoạt động là một con dấu</p>
    </div>
  );
}

type Ben = 'trai' | 'phai' | 'don';
const BO_GOC: Record<Ben, string> = { trai: 'rounded-l-2xl', phai: 'rounded-r-2xl', don: 'rounded-2xl' };
// Bóng nhẹ ở gáy sách
const GAY: Record<Ben, string> = {
  trai: 'bg-gradient-to-l from-slate-900/10 to-transparent right-0',
  phai: 'bg-gradient-to-r from-slate-900/10 to-transparent left-0',
  don: 'bg-gradient-to-r from-slate-900/10 to-transparent left-0',
};

function To({ ben, so, children }: { ben: Ben; so: number; children: ReactNode }) {
  return (
    <div className={`relative flex h-full min-h-[40rem] min-w-0 flex-col overflow-hidden bg-[#f8fbff] ring-1 ring-[#c9d6f5] ring-inset p-5 pb-12 sm:p-8 sm:pb-12 ${BO_GOC[ben]}`}
      style={so === 0 ? { backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 27px, #e0ecfb 27px 28px)' } : undefined}>
      {children}
      <span aria-hidden="true" className={`pointer-events-none absolute inset-y-0 w-8 ${GAY[ben]}`} />
      <span aria-hidden="true" className={`absolute bottom-4 text-sm font-bold text-[#4a63a8] tabular-nums ${ben === 'trai' ? 'left-8' : 'right-8'}`}>{so + 1}</span>
    </div>
  );
}

function QuyenSo({ ds, thongTin, chuDay, chuTay, trang, setTrang, vuaMo, daMo }: {
  ds: BanGhi[]; thongTin: ReactNode; chuDay: string; chuTay: string; trang: number; setTrang: (t: number) => void; vuaMo: boolean; daMo: () => void;
}) {
  const doi = useManHinh('(min-width: 64rem)'); // đủ rộng thì mở hai trang cạnh nhau
  const moiTrang = useManHinh('(min-width: 40rem)') ? 9 : 6;
  // Lật trang là do người xem bấm nên vẫn chạy khi nút Hiệu ứng tắt, trừ khi máy yêu cầu giảm chuyển động
  const mayGiam = useManHinh('(prefers-reduced-motion: reduce)');
  const giam = !useBatHieuUng() && mayGiam;
  const buoc = doi ? 2 : 1;
  const cham = useRef<{ x: number; y: number } | null>(null);
  // tu = null: đang lật bìa để mở hộ chiếu
  const [lat, setLat] = useState<{ tu: number | null; den: number; luot: number } | null>(() => (vuaMo && !giam ? { tu: null, den: 0, luot: 0 } : null));

  const soToDau = Math.max(1, Math.ceil(ds.length / moiTrang));
  const tong = Math.ceil((1 + soToDau) / buoc) * buoc;
  const viTri = Math.floor(Math.min(trang, tong - 1) / buoc) * buoc;

  function sang(huong: 1 | -1) {
    const den = viTri + huong * buoc;
    if (den < 0 || den >= tong) return;
    setTrang(den);
    daMo();
    setLat(giam ? null : { tu: viTri, den, luot: (lat?.luot ?? 0) + 1 });
  }

  function tha(e: TouchEvent) {
    const dau = cham.current;
    cham.current = null;
    if (!dau) return;
    const dx = e.changedTouches[0].clientX - dau.x;
    const dy = e.changedTouches[0].clientY - dau.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) sang(dx < 0 ? 1 : -1);
  }

  function to(so: number, ben: Ben) {
    if (so === 0) return <To ben={ben} so={0}>{thongTin}</To>;
    const dau = (so - 1) * moiTrang;
    const phan = ds.slice(dau, dau + moiTrang);
    return (
      <To ben={ben} so={so}>
        <p className={`text-sm font-bold text-[#4a63a8] ${chuDay}`}>
          {phan.length ? `Con dấu ${dau + 1}–${dau + phan.length} trong ${ds.length} lượt` : 'Con dấu'}
        </p>
        {phan.length ? (
          <ol start={dau + 1} className={`mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 ${phan.length === moiTrang ? 'flex-1 content-evenly' : ''}`}>
            {phan.map((bg, i) => <ConDau key={dau + i} bg={bg} i={dau + i} chuDay={chuDay} />)}
          </ol>
        ) : (
          <p className={`my-auto text-center text-xl text-[#4a63a8] ${chuTay}`}>
            {ds.length ? 'Trang này để dành cho những con dấu tiếp theo' : 'Chưa có con dấu nào, hẹn bạn ở hoạt động tới'}
          </p>
        )}
      </To>
    );
  }

  const moBia = lat?.tu === null;
  const tien = !lat || lat.tu === null || lat.den > lat.tu;
  const thap = lat ? Math.min(lat.tu ?? lat.den, lat.den) : viTri;
  const cao = lat ? Math.max(lat.tu ?? lat.den, lat.den) : viTri;
  const matTruoc = !lat ? null : moBia ? <BiaHoChieu chuDay={chuDay} chuTay={chuTay} /> : to(doi ? thap + 1 : thap, doi ? 'phai' : 'don');
  const matSau = !lat || !doi ? null : to(moBia ? 0 : cao, 'trai');

  const nut = `inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-[#1f45b5] px-4 text-base font-bold text-[#1f45b5] transition-colors hover:bg-[#1f45b5] hover:text-white aria-disabled:pointer-events-none aria-disabled:border-[#c9d6f5] aria-disabled:text-[#4a63a8] ${chuDay}`;

  return (
    <div role="group" aria-label="Hộ chiếu tình nguyện">
      <div className="relative mx-auto max-w-[36rem] touch-pan-y p-2 [perspective:2400px] lg:max-w-none"
        onTouchStart={e => { cham.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }}
        onTouchEnd={tha} onTouchCancel={() => { cham.current = null; }}>
        {/* Bìa cứng phía dưới; lúc đang mở thì nửa trái còn trống */}
        <span aria-hidden="true" className={`absolute inset-y-0 right-0 rounded-3xl bg-[#1f45b5] shadow-[0_18px_30px_-16px_rgba(15,23,42,0.4)] ${moBia && doi ? 'left-1/2 rounded-l-none' : 'left-0'}`} />
        <div className="relative grid lg:grid-cols-2">
          {doi ? (
            <>
              <div className="min-w-0">{!moBia && to(thap, 'trai')}</div>
              <div className="min-w-0">{to(cao + 1, 'phai')}</div>
            </>
          ) : to(cao, 'don')}
        </div>
        {lat && (
          <MotionConfig reducedMotion="never"><motion.div key={lat.luot} inert aria-hidden="true"
            className={`absolute z-10 origin-left [transform-style:preserve-3d] ${doi ? 'left-1/2' : moBia ? 'left-0' : 'left-2'} ${moBia ? 'inset-y-0 right-0' : 'inset-y-2 right-2'}`}
            initial={{ transform: `rotateY(${tien ? 0 : -180}deg)` }} animate={{ transform: `rotateY(${tien ? -180 : 0}deg)` }}
            transition={{ duration: moBia ? 1 : 0.7, ease: [0.45, 0.05, 0.3, 1] }}
            onAnimationComplete={() => { daMo(); setLat(h => (h === lat ? null : h)); }}>
            <div className={`absolute inset-0 ${MAT}`}>{matTruoc}</div>
            {matSau && <div className={`absolute inset-0 [transform:rotateY(180deg)] ${MAT} ${moBia ? 'rounded-l-3xl bg-[#1f45b5] p-2 pr-0' : ''}`}>{matSau}</div>}
          </motion.div></MotionConfig>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 sm:justify-center sm:gap-6"
      onKeyDown={e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); sang(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); sang(-1); }
      }}>
        <button type="button" onClick={() => sang(-1)} aria-disabled={viTri === 0} aria-label="Trang trước" className={nut}>
          <ChevronLeft aria-hidden="true" size={20} /> <span className="max-sm:hidden">Trang trước</span>
        </button>
        <p aria-live="polite" className={`text-center text-base text-[#4a63a8] tabular-nums ${chuDay}`}>
          Trang {doi ? `${viTri + 1}–${viTri + 2}` : viTri + 1} / {tong}
        </p>
        <button type="button" onClick={() => sang(1)} aria-disabled={viTri + buoc >= tong} aria-label="Trang sau" className={nut}>
          <span className="max-sm:hidden">Trang sau</span> <ChevronRight aria-hidden="true" size={20} />
        </button>
      </div>
    </div>
  );
}

function DanhSach({ ds, chuDay }: { ds: BanGhi[]; chuDay: string }) {
  const [tim, setTim] = useState('');
  const [soHien, setSoHien] = useState(MOI_LAN);
  const khop = ds.filter(bg => boDau(`${bg.name} ${bg.shift} ${ngayGon(bg.date)}`).includes(boDau(tim.trim())));
  const thang: { ten: string; muc: BanGhi[] }[] = [];
  for (const bg of khop.slice(0, soHien)) {
    const ten = bg.date ? `Tháng ${Number(bg.date.slice(5, 7))}/${bg.date.slice(0, 4)}` : 'Chưa ghi ngày';
    if (thang.at(-1)?.ten === ten) thang.at(-1)!.muc.push(bg);
    else thang.push({ ten, muc: [bg] });
  }

  return (
    <section aria-label="Danh sách hoạt động" className="mx-auto max-w-4xl rounded-2xl border-2 border-[#c9d6f5] bg-white p-5 sm:p-8">
      <label className="flex items-center gap-3 rounded-xl border-2 border-[#4a63a8] px-4 focus-within:ring-4 focus-within:ring-[#4a6fd1]">
        <Search aria-hidden="true" size={18} className="shrink-0 text-[#1f45b5]" />
        <input type="search" value={tim} onChange={e => { setTim(e.target.value); setSoHien(MOI_LAN); }} aria-label="Tìm hoạt động đã tham gia" autoComplete="off"
          placeholder="Tìm tên, ca hoặc ngày" className="min-h-11 min-w-0 flex-1 bg-transparent text-base text-[#1f45b5] outline-none placeholder:text-[#4a63a8]" />
      </label>
      <p role="status" className="mt-3 text-sm font-semibold text-[#4a63a8]">{khop.length ? `${khop.length} lượt tham gia` : tim.trim() ? 'Không tìm thấy hoạt động phù hợp' : 'Chưa có lượt tham gia nào'}</p>
      {thang.map(t => (
        <div key={t.ten} className="mt-6">
          <h3 className={`text-lg font-extrabold text-[#1f45b5] ${chuDay}`}>{t.ten}</h3>
          <ul className="mt-1 divide-y divide-[#dbe4f8]">
            {t.muc.map((bg, i) => (
              <li key={i} className="flex items-start justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="text-base leading-6 font-semibold break-words text-slate-800">{bg.name}</p>
                  <p className="text-sm leading-6 text-slate-600 tabular-nums">{[ngayGon(bg.date), bg.shift, bg.type].filter(Boolean).join(' · ')}</p>
                </div>
                <p className={`shrink-0 text-base leading-6 font-extrabold tabular-nums ${laMang(bg) ? 'text-[#1f45b5]' : 'text-[#13703a]'} ${chuDay}`}>{giaTri(bg)}{!laMang(bg) && ' điểm'}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {khop.length > soHien && (
        <button type="button" onClick={() => setSoHien(soHien + MOI_LAN)} className={`mt-5 min-h-11 w-full rounded-full border-2 border-[#1f45b5] px-5 text-base font-bold text-[#1f45b5] transition-colors hover:bg-[#1f45b5] hover:text-white ${chuDay}`}>
          Xem thêm ({khop.length - soHien} lượt)
        </button>
      )}
    </section>
  );
}

// Hộ chiếu đã mở: xem kiểu lật trang hoặc danh sách, lọc theo loại
export default function SoHoChieu({ ds, thongTin, chuDay, chuTay }: { ds: BanGhi[]; thongTin: ReactNode; chuDay: string; chuTay: string }) {
  const [kieu, setKieu] = useState<'lat' | 'danh-sach'>('lat');
  const [loai, setLoai] = useState(LOAI[0]);
  const [trang, setTrang] = useState(0);
  const [vuaMo, setVuaMo] = useState(true);
  const loc = loai === LOAI[0] ? ds : ds.filter(bg => bg.type === loai);
  const nut = (chon: boolean) => `inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 text-base font-bold transition-colors ${chuDay} ${chon ? 'border-[#1f45b5] bg-[#1f45b5] text-white' : 'border-[#c9d6f5] bg-white text-[#1f45b5] hover:border-[#1f45b5]'}`;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div role="group" aria-label="Cách xem" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={kieu === 'lat'} onClick={() => setKieu('lat')} className={nut(kieu === 'lat')}><BookOpen aria-hidden="true" size={18} /> Lật trang</button>
          <button type="button" aria-pressed={kieu === 'danh-sach'} onClick={() => { setVuaMo(false); setKieu('danh-sach'); }} className={nut(kieu === 'danh-sach')}><List aria-hidden="true" size={18} /> Danh sách</button>
        </div>
        {ds.length > 0 && (
          <div role="group" aria-label="Lọc theo loại" className="flex flex-wrap gap-2">
            {LOAI.map((l, i) => (
              // Về trang con dấu đầu tiên của loại vừa chọn
              <button key={l} type="button" aria-pressed={loai === l} onClick={() => { setVuaMo(false); setLoai(l); setTrang(1); }} className={nut(loai === l)}>
                <span className="sm:hidden">{i === 0 ? l : i === 1 ? 'Đội' : 'Mảng'}</span><span className="max-sm:hidden">{l}</span> <span className="tabular-nums">{l === LOAI[0] ? ds.length : ds.filter(bg => bg.type === l).length}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {kieu === 'lat'
        ? <QuyenSo key={loai} ds={loc} thongTin={thongTin} chuDay={chuDay} chuTay={chuTay} trang={trang} setTrang={setTrang} vuaMo={vuaMo} daMo={() => setVuaMo(false)} />
        : <DanhSach key={loai} ds={loc} chuDay={chuDay} />}
    </div>
  );
}
