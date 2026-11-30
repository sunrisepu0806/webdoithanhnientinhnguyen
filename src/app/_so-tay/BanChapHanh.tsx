import { Camera } from 'lucide-react';
import { AnhPhongTo, HienDan } from './ChuyenDong';
import { NHIEM_KY, SO_THANH_VIEN_BCH, doiPho, doiTruong, truongBan, type ThanhVienBch } from './ban-chap-hanh';

const XOAY = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', 'rotate-[-1.5deg]', 'rotate-[1.5deg]'];
const BANG_KEO = ['bg-[#dbe4f8]/90', 'bg-[#dff3e4]/90'];
type Co = 'to' | 'vua' | 'nho';

// Thẻ polaroid dán băng keo: ảnh (hoặc khung chờ ảnh), tên, chức vụ
function TheBch({ tv, so, co = 'vua', chuDay, chuTay }: { tv: ThanhVienBch; so: number; co?: Co; chuDay: string; chuTay: string }) {
  const nho = co === 'nho';
  return (
    <figure className={`group relative mx-auto w-full rounded-sm bg-white shadow-[0_12px_22px_-12px_rgba(31,69,181,0.45)] transition duration-300 hover:-translate-y-1 hover:rotate-0 ${nho ? 'max-w-[11rem] p-2 pb-3' : co === 'to' ? 'max-w-xs p-3 pb-4 lg:max-w-[14.5rem]' : 'max-w-[15rem] p-3 pb-4 lg:max-w-[11.5rem] lg:p-2.5'} ${XOAY[so % XOAY.length]}`}>
      <span aria-hidden="true" className={`absolute left-1/2 z-10 -translate-x-1/2 ${nho ? '-top-2.5 h-5 w-16' : '-top-3.5 h-7 w-24'} ${so % 2 ? 'rotate-3' : '-rotate-3'} ${BANG_KEO[so % 2]}`} />
      {tv.anh
        ? <AnhPhongTo src={tv.anh} alt={`${tv.chucVu} ${tv.ten}`} chuThich={`${tv.ten} · ${tv.chucVu}`} className="aspect-[4/5] w-full object-cover object-[50%_35%]" />
        : (
          <div className="grid aspect-[4/5] place-items-center rounded-sm border-2 border-dashed border-[#1f45b5]/35 bg-[#f4f7fd] text-[#1f45b5]/55">
            <span className="text-center">
              <Camera aria-hidden="true" className="mx-auto" size={co === 'to' ? 34 : nho ? 22 : 28} />
              <span className={`mt-1 block ${nho ? 'text-sm' : 'text-lg'} ${chuTay}`}>Ảnh sắp có</span>
            </span>
          </div>
        )}
      <figcaption className={`text-center ${nho ? 'mt-2' : 'mt-3'}`}>
        <span className={`inline-block rounded-full px-2.5 py-0.5 font-bold leading-tight tracking-wide text-white uppercase sm:whitespace-nowrap ${nho ? 'text-[10px]' : 'text-[10px] sm:text-xs'} ${co === 'to' ? 'bg-[#16883f]' : 'bg-[#1f45b5]'} ${chuDay}`}>{tv.chucVu}</span>
        <span className={`mt-1.5 block leading-tight font-extrabold text-[#1f45b5] ${co === 'to' ? 'text-2xl' : nho ? 'text-base' : 'text-xl'} ${chuDay}`}>{tv.ten}</span>
        {tv.lop && <span className={`block text-[#4a63a8] ${nho ? 'text-sm' : 'text-base'} ${chuTay}`}>{tv.lop}</span>}
      </figcaption>
    </figure>
  );
}


export default function BanChapHanh({ chuDay, chuTay }: { chuDay: string; chuTay: string }) {
  // Hàng ngang trên máy tính: Trưởng ban · Đội phó · ĐỘI TRƯỞNG · Đội phó · Trưởng ban
  const hang = [
    { tv: truongBan[0], cho: 'order-4 lg:order-1' },
    { tv: doiPho[0], cho: 'order-2 lg:order-2 lg:mt-6' },
    { tv: doiTruong, cho: 'order-1 col-span-2 lg:order-3 lg:col-span-1', to: true },
    { tv: doiPho[1], cho: 'order-3 lg:order-4 lg:mt-6' },
    { tv: truongBan[1], cho: 'order-5 lg:order-5' },
  ];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <p className={`text-lg text-[#4a63a8] ${chuTay}`}>Ban điều hành · Nhiệm kỳ {NHIEM_KY}</p>
        <p className="relative flex -rotate-1 items-center gap-2 rounded-xl bg-white px-3.5 py-1">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-xl border-2 border-[#1f45b5] [filter:url(#net-tay)]" />
          <span className={`text-3xl leading-none font-extrabold text-[#16883f] ${chuDay}`}>{SO_THANH_VIEN_BCH}</span>
          <span className={`text-base leading-tight font-bold text-[#1f45b5] ${chuDay}`}>thành viên<br />Ban Chấp hành</span>
        </p>
      </div>
      <ul className="mt-6 grid grid-cols-2 items-start gap-x-5 gap-y-8 sm:gap-x-8 lg:grid-cols-[1fr_1fr_1.3fr_1fr_1fr] lg:gap-x-6">
        {hang.map(({ tv, cho, to }, i) => (
          <li key={tv.chucVu} className={cho}>
            <HienDan tre={Math.abs(2 - i) * 0.12}><TheBch tv={tv} so={i} co={to ? 'to' : 'vua'} chuDay={chuDay} chuTay={chuTay} /></HienDan>
          </li>
        ))}
      </ul>

      {doiTruong.loiNhan && (
        <HienDan className="relative mx-auto mt-10 max-w-xl">
          <div className="relative rounded-2xl bg-white p-6" style={{ backgroundImage: 'repeating-linear-gradient(transparent 0 31px, #dbe4f8 31px 32px)', backgroundPosition: '0 14px' }}>
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl border-[2.5px] border-[#1f45b5] [filter:url(#net-tay)]" />
            <p className={`text-2xl leading-8 text-[#1f45b5] ${chuTay}`}>“{doiTruong.loiNhan}”</p>
            <p className={`mt-3 text-right text-lg text-[#16883f] ${chuTay}`}>— {doiTruong.ten}, {doiTruong.chucVu}</p>
          </div>
        </HienDan>
      )}

    </div>
  );
}
