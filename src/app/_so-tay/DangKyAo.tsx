'use client';

import { useState } from 'react';
import { Ruler, Shirt } from 'lucide-react';

// Bảng size áo thun cổ trụ của xưởng: áo nam có số đo, áo nữ chỉ theo cân nặng. Một giá cho mọi size.
export type KieuAo = 'nam' | 'nu';
export type DangKy = { kieu: KieuAo; size: string };
type Dong = { size: string; tu: number; den: number | null; vai?: number; nguc?: number; dai?: number };

const BANG: Record<KieuAo, Dong[]> = {
  nam: [
    { size: 'S', vai: 40, nguc: 84, dai: 67, tu: 40, den: 50 }, { size: 'M', vai: 42, nguc: 98, dai: 69, tu: 50, den: 60 },
    { size: 'L', vai: 44, nguc: 102, dai: 71, tu: 60, den: 68 }, { size: 'XL', vai: 46, nguc: 106, dai: 73, tu: 68, den: 75 },
    { size: 'XXL', vai: 48, nguc: 110, dai: 75, tu: 75, den: 85 }, { size: 'XXXL', vai: 50, nguc: 114, dai: 77, tu: 85, den: null },
  ],
  nu: [
    { size: 'XS', tu: 40, den: 48 }, { size: 'S', tu: 50, den: 60 }, { size: 'M', tu: 60, den: 68 }, { size: 'L', tu: 68, den: 75 }, { size: 'XL', tu: 75, den: 83 },
  ],
};
export const TEN_KIEU: Record<KieuAo, string> = { nam: 'Áo nam', nu: 'Áo nữ' };
const canNang = (d: Dong) => (d.den === null ? `trên ${d.tu}kg` : `${d.tu}–${d.den}kg`);

/** Gợi ý theo cân nặng. Hai size giáp nhau thì gợi ý cả hai, để bạn tự chọn theo dáng người. */
function goiY(kieu: KieuAo, kg: number) {
  const bang = BANG[kieu];
  if (!(kg > 0)) return '';
  const hop = bang.filter(d => kg >= d.tu && (d.den === null || kg <= d.den));
  if (hop.length) return `Gợi ý: size ${hop.map(d => d.size).join(' hoặc ')}.`;
  if (kg < bang[0].tu) return `Nhẹ hơn bảng size, bạn chọn size ${bang[0].size}.`;
  const lon = bang[bang.length - 1];
  if (lon.den !== null && kg > lon.den) return `Nặng hơn bảng size ${TEN_KIEU[kieu].toLowerCase()}, bạn chọn size ${lon.size} hoặc hỏi thủ quỹ.`;
  // Rơi vào khoảng trống giữa hai size (ví dụ 49kg áo nữ): gợi ý size lớn hơn
  return `Gợi ý: size ${bang.find(d => kg < d.tu)?.size}.`;
}

export default function DangKyAo({ ao, doiDuoc, lyDoKhoa, dangGui, luu }: {
  ao: DangKy | null; doiDuoc: boolean; lyDoKhoa: string; dangGui: boolean; luu: (dk: DangKy) => Promise<boolean>;
}) {
  const [sua, setSua] = useState(!ao);
  const [kieu, setKieu] = useState<KieuAo>(ao?.kieu ?? 'nam');
  const [size, setSize] = useState(ao?.size ?? '');
  const [kg, setKg] = useState('');
  const [loi, setLoi] = useState('');
  const nut = (chon: boolean) => `min-h-11 rounded-xl border-2 px-3 text-base font-bold transition-colors disabled:opacity-60 ${chon ? 'border-[#1f45b5] bg-[#1f45b5] text-white' : 'border-[#c9d6f5] bg-white text-[#1f45b5] hover:border-[#1f45b5]'}`;

  if (ao && !sua) return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-xl bg-[#dff3e4] px-4 py-3 text-base text-[#13703a]">
      <p className="flex items-center gap-2 font-semibold"><Shirt aria-hidden="true" size={20} /> Đã đăng ký {TEN_KIEU[ao.kieu].toLowerCase()} size {ao.size}</p>
      {doiDuoc ? <button type="button" disabled={dangGui} onClick={() => { setSua(true); setLoi(''); }} className="min-h-11 font-bold underline underline-offset-4">Đổi size</button>
        : <span>{lyDoKhoa}</span>}
    </div>
  );
  if (!doiDuoc) return <p className="mt-4 rounded-xl bg-[#fff4d6] px-4 py-3 text-base text-[#5c3800]">Bạn chưa chọn size. {lyDoKhoa} Bạn liên hệ thủ quỹ để được hỗ trợ.</p>;

  return (
    <fieldset disabled={dangGui} className="mt-4 rounded-xl border-2 border-[#c9d6f5] p-4">
      <legend className="px-1 text-base font-bold text-[#1f45b5]">{ao ? 'Đổi size áo' : 'Chọn size áo'}</legend>
      {!ao && <p className="text-base leading-6 text-slate-700">Áo một giá cho mọi size. Chọn size trước rồi mới nộp tiền áo.</p>}
      <div role="group" aria-label="Kiểu áo" className="mt-3 grid grid-cols-2 gap-2">
        {(['nam', 'nu'] as const).map(k => <button key={k} type="button" aria-pressed={kieu === k} onClick={() => { setKieu(k); setSize(''); setLoi(''); }} className={nut(kieu === k)}>{TEN_KIEU[k]}</button>)}
      </div>
      <label className="mt-4 block text-base font-semibold text-[#1f45b5]">Cân nặng của bạn (kg, không bắt buộc)
        <input inputMode="numeric" value={kg} onChange={e => setKg(e.target.value.replace(/\D/g, '').slice(0, 3))} aria-describedby="goi-y-size"
          className="mt-1.5 block min-h-12 w-32 rounded-xl border-2 border-[#4a63a8] bg-white px-3 text-base font-normal text-slate-800 outline-none focus:border-[#1f45b5] focus:ring-4 focus:ring-[#4a6fd1]/50" /></label>
      <p id="goi-y-size" role="status" className="mt-1 min-h-6 text-base font-semibold text-[#17368f]">{goiY(kieu, Number(kg))}</p>
      <div role="radiogroup" aria-label={`Size ${TEN_KIEU[kieu].toLowerCase()}`} className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {BANG[kieu].map(d => <button key={d.size} type="button" role="radio" aria-checked={size === d.size} onClick={() => { setSize(d.size); setLoi(''); }} className={nut(size === d.size)}>{d.size}</button>)}
      </div>
      <details className="mt-3">
        <summary className="flex min-h-11 cursor-pointer items-center gap-2 text-base font-semibold text-[#1f45b5]"><Ruler aria-hidden="true" size={18} /> Xem bảng size {TEN_KIEU[kieu].toLowerCase()}</summary>
        <div className="overflow-x-auto">
          <table className="mt-1 w-full min-w-64 border-collapse text-left text-base tabular-nums">
            <caption className="sr-only">Bảng size {TEN_KIEU[kieu].toLowerCase()}</caption>
            <thead><tr className="border-b-2 border-[#c9d6f5] text-slate-700">
              <th scope="col" className="py-2 pr-3 font-semibold">Size</th>
              {kieu === 'nam' && <><th scope="col" className="py-2 pr-3 font-semibold">Ngang vai</th><th scope="col" className="py-2 pr-3 font-semibold">Vòng ngực</th><th scope="col" className="py-2 pr-3 font-semibold">Dài áo</th></>}
              <th scope="col" className="py-2 font-semibold">Cân nặng</th>
            </tr></thead>
            <tbody>{BANG[kieu].map(d => <tr key={d.size} className="border-b border-[#dbe4f8]">
              <th scope="row" className="py-2 pr-3 font-bold text-[#1f45b5]">{d.size}</th>
              {kieu === 'nam' && <><td className="py-2 pr-3">{d.vai}cm</td><td className="py-2 pr-3">{d.nguc}cm</td><td className="py-2 pr-3">{d.dai}cm</td></>}
              <td className="py-2">{canNang(d)}</td>
            </tr>)}</tbody>
          </table>
        </div>
        <p className="mt-2 text-base leading-6 text-slate-700">Theo bảng size áo thun cổ trụ của xưởng.</p>
      </details>
      {loi && <p role="alert" className="mt-3 text-base font-semibold text-[#b42318]">{loi}</p>}
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
        <button type="button" onClick={async () => {
          if (!size) return setLoi('Bạn chọn size nhé.');
          if (await luu({ kieu, size })) setSua(false);
        }} className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#1f45b5] px-5 text-base font-bold text-white transition-colors hover:bg-[#17368f] disabled:bg-[#4a63a8]">Lưu size</button>
        {ao && <button type="button" onClick={() => { setSua(false); setKieu(ao.kieu); setSize(ao.size); setLoi(''); }} className="min-h-11 text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline">Hủy</button>}
      </div>
    </fieldset>
  );
}
