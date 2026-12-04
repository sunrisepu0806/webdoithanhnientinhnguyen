'use client';

import { useRef, useState, type ReactNode } from 'react';
import { Award, Bell, CalendarPlus, CircleCheck, Clock, FlaskConical, MapPin, QrCode, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export type Nguoi = { mssv: string; name: string; group: string };
export type HoatDong = { date: string; shift?: string; name: string; type: string; units?: number; points: number };

export const soBuoi = (ds: HoatDong[]) => ds.reduce((t, h) => t + (h.units ?? 1), 0);
export const soDiem = (ds: HoatDong[]) => ds.reduce((t, h) => t + h.points, 0);
export const ngay = (d: string) => /^\d{4}-\d{2}-\d{2}/.test(d) ? d.slice(0, 10).split('-').reverse().join('/') : 'Chưa có ngày';

const nutNho = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-[#1f45b5] px-4 text-base font-bold text-[#1f45b5] transition-colors hover:bg-[#f4f7fd]';

function taiFile(noiDung: Blob, ten: string) {
  const url = URL.createObjectURL(noiDung);
  const a = document.createElement('a');
  a.href = url;
  a.download = ten;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Tạo file ngay trong trình duyệt. Mọi ô chữ được ghi dạng chữ nên không bị hiểu thành công thức. */
export async function taiExcel(nguoi: Nguoi, ds: HoatDong[], mau: boolean) {
  const { Workbook } = await import('exceljs');
  const so = new Workbook();
  const trang = so.addWorksheet('Hoạt động');
  trang.addRow([mau ? 'DỮ LIỆU MẪU, KHÔNG PHẢI ĐIỂM DANH THẬT' : 'Hoạt động đã tham gia (bản thử trên máy)']).font = { bold: true };
  trang.addRow([`${nguoi.name || 'Thành viên'}, mã sinh viên ${nguoi.mssv}${nguoi.group && `, tổ ${nguoi.group}`}`]);
  trang.addRow([]);
  trang.addRow(['Ngày', 'Ca', 'Hoạt động', 'Loại', 'Số buổi', 'Điểm']).font = { bold: true };
  for (const h of ds) trang.addRow([ngay(h.date), h.shift ?? '', h.name, h.type, h.units ?? 1, h.points]);
  trang.addRow(['Tổng', '', '', '', soBuoi(ds), soDiem(ds)]).font = { bold: true };
  [14, 12, 44, 20, 10, 10].forEach((rong, i) => { trang.getColumn(i + 1).width = rong; });
  taiFile(new Blob([await so.xlsx.writeBuffer()], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), `hoat-dong-${mau ? 'mau' : nguoi.mssv}.xlsx`);
}

export function NhanMau({ children = 'Dữ liệu mẫu' }: { children?: ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#fff4d6] px-2.5 py-1 text-base leading-5 font-semibold text-[#5c3800]"><FlaskConical aria-hidden="true" size={16} className="shrink-0" /> {children}</span>;
}

/** Mã QR chứa đúng mã sinh viên, là mã máy quét điểm danh đang đọc. Mã này không phải bí mật và không dùng để đăng nhập. */
export function MaDiemDanh({ nguoi, chuDay }: { nguoi: Nguoi; chuDay: string }) {
  const hop = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => hop.current?.showModal()} className={`mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-4 text-lg font-bold text-[#1f45b5] transition-colors hover:bg-[#dbe4f8] ${chuDay}`}><QrCode aria-hidden="true" size={22} /> Mở mã điểm danh</button>
      <dialog ref={hop} aria-labelledby="ten-ma-diem-danh" onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        className="m-auto w-[min(24rem,calc(100%-2rem))] overflow-hidden rounded-3xl bg-white p-0 text-slate-800 backdrop:bg-slate-900/60">
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 id="ten-ma-diem-danh" className={`text-2xl leading-tight font-extrabold text-[#1f45b5] ${chuDay}`}>Mã điểm danh</h2>
            <button type="button" aria-label="Đóng" onClick={() => hop.current?.close()} className="grid size-11 shrink-0 place-items-center rounded-full text-[#1f45b5] hover:bg-[#f4f7fd]"><X aria-hidden="true" size={24} /></button>
          </div>
          <div className="mt-4 bg-white p-2"><QRCodeSVG value={nguoi.mssv} level="M" marginSize={4} title={`Mã QR của mã sinh viên ${nguoi.mssv}`} className="mx-auto h-auto w-full max-w-64" /></div>
          <p className={`mt-3 text-center text-xl leading-tight font-extrabold break-words text-[#1f45b5] ${chuDay}`}>{nguoi.name || 'Thành viên Đội'}</p>
          <p className="mt-1 text-center text-lg tabular-nums">{nguoi.mssv}{nguoi.group && ` · Tổ ${nguoi.group}`}</p>
          <p className="mt-3 text-center text-base leading-6 text-slate-700">Đưa mã này cho người quét điểm danh. Nếu khó quét, hãy tăng độ sáng màn hình.</p>
        </div>
      </dialog>
    </>
  );
}

const KHOA_MUC_TIEU = 'tntn-muc-tieu-diem';
const CAC_MUC = [50, 100, 150, 200];
export function xoaMucTieu() { try { localStorage.removeItem(KHOA_MUC_TIEU); } catch { /* bỏ qua */ } }

/** Mục tiêu tự đặt, chỉ lưu con số trong trình duyệt và được xóa khi đăng xuất. */
export function MucTieu({ diem, kieu }: { diem: number; kieu: string }) {
  const [muc, setMuc] = useState(() => {
    try { const so = Number(localStorage.getItem(KHOA_MUC_TIEU)); return CAC_MUC.includes(so) ? so : CAC_MUC[0]; } catch { return CAC_MUC[0]; }
  });
  function doi(so: number) {
    setMuc(so);
    try { localStorage.setItem(KHOA_MUC_TIEU, String(so)); } catch { /* vẫn dùng được trong lần mở này */ }
  }
  return (
    <section aria-labelledby="muc-tieu">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="muc-tieu" className={kieu}>Mục tiêu của bạn</h3>
        <select aria-label="Chọn mục tiêu điểm" value={muc} onChange={e => doi(Number(e.target.value))} className="min-h-11 rounded-xl border-2 border-[#4a63a8] bg-white px-3 text-base text-slate-800">
          {CAC_MUC.map(so => <option key={so} value={so}>{so} điểm</option>)}
        </select>
      </div>
      <div role="progressbar" aria-labelledby="muc-tieu" aria-valuemin={0} aria-valuemax={muc} aria-valuenow={Math.max(0, Math.min(diem, muc))} aria-valuetext={`${diem} trên ${muc} điểm`} className="mt-3 h-3 overflow-hidden rounded-full bg-[#dbe4f8]">
        <div className="h-full rounded-full bg-[#16883f]" style={{ width: `${Math.max(0, Math.min(100, diem / muc * 100))}%` }} />
      </div>
      <p className="mt-2 text-base leading-6 text-slate-700">{diem >= muc ? `Bạn đã đạt mục tiêu ${muc} điểm.` : `Bạn có ${diem} điểm, còn ${muc - diem} điểm nữa.`} Đây là mục tiêu bạn tự đặt.</p>
    </section>
  );
}

const CAC_MOC = [1, 5, 10, 20];
export function CotMoc({ buoi, kieu }: { buoi: number; kieu: string }) {
  return (
    <section aria-labelledby="cot-moc">
      <h3 id="cot-moc" className={kieu}>Cột mốc tham gia</h3>
      <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-2">
        {CAC_MOC.map(moc => {
          const dat = buoi >= moc;
          return (
            <li key={moc} className={`flex items-center gap-2.5 rounded-xl border-2 px-3 py-2.5 ${dat ? 'border-[#16883f] bg-[#dff3e4] text-[#13703a]' : 'border-dashed border-[#c9d6f5] text-slate-600'}`}>
              <Award aria-hidden="true" size={24} className="shrink-0" />
              <span className="text-base leading-5"><strong className="block">{moc} buổi</strong>{dat ? 'Đã đạt' : `Còn ${moc - buoi}`}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ---- Dữ liệu mẫu: chỉ nằm trong bộ nhớ của trang, không gửi đi đâu ----

export type TraLoi = { kieu: 'tham-gia' } | { kieu: 'vang'; lyDo: string };
type Buoi = { id: string; ten: string; noi: string; ngay: string };

/** Các buổi mẫu luôn nằm sau hôm nay, để lịch không bị cũ. */
export function taoLichMau(): Buoi[] {
  const sau = (n: number) => new Date(Date.now() + n * 86400000).toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
  return [
    { id: 'mau-1', ten: 'Hoạt động mẫu sắp tới 1', noi: 'Địa điểm mẫu A', ngay: sau(3) },
    { id: 'mau-2', ten: 'Hoạt động mẫu sắp tới 2', noi: 'Địa điểm mẫu B', ngay: sau(9) },
    { id: 'mau-3', ten: 'Hoạt động mẫu sắp tới 3', noi: 'Địa điểm mẫu C', ngay: sau(16) },
  ];
}

function taiLich(b: Buoi) {
  const gon = b.ngay.replaceAll('-', '');
  // 7 giờ đến 10 giờ ở Việt Nam là 0 giờ đến 3 giờ UTC
  taiFile(new Blob([[
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//TNTN QNU//Ban thu//VI', 'BEGIN:VEVENT', `UID:${b.id}-${gon}@ban-thu.invalid`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, '')}`, `DTSTART:${gon}T000000Z`, `DTEND:${gon}T030000Z`,
    `SUMMARY:[Mẫu] ${b.ten}`, `LOCATION:${b.noi}`, 'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n')], { type: 'text/calendar;charset=utf-8' }), `${b.id}.ics`);
}

function TheLich({ b, traLoi, doi }: { b: Buoi; traLoi?: TraLoi; doi: (t?: TraLoi) => void }) {
  const [dangXin, setDangXin] = useState(false);
  const [lyDo, setLyDo] = useState('');
  const [loi, setLoi] = useState('');
  return (
    <li className="rounded-2xl border-2 border-[#c9d6f5] p-4 sm:p-5">
      <h3 className="text-lg leading-6 font-bold text-slate-800">{b.ten}</h3>
      <p className="mt-2 flex items-center gap-2 text-base leading-6 text-slate-700"><Clock aria-hidden="true" size={18} className="shrink-0 text-[#1f45b5]" /> {ngay(b.ngay)}, 7 giờ đến 10 giờ</p>
      <p className="mt-1 flex items-center gap-2 text-base leading-6 text-slate-700"><MapPin aria-hidden="true" size={18} className="shrink-0 text-[#1f45b5]" /> {b.noi}</p>
      <div role="status">
        {traLoi && <p className={`mt-3 rounded-xl px-4 py-3 text-base leading-6 font-semibold break-words ${traLoi.kieu === 'tham-gia' ? 'bg-[#dff3e4] text-[#13703a]' : 'bg-[#f4f7fd] text-[#17368f]'}`}>{traLoi.kieu === 'tham-gia' ? 'Bạn đã chọn tham gia.' : `Bạn đã chọn xin vắng: ${traLoi.lyDo}`}</p>}
      </div>
      {dangXin && (
        <form noValidate className="mt-3" onSubmit={e => {
          e.preventDefault();
          if (!lyDo.trim()) return setLoi('Bạn nhập lý do nhé.');
          doi({ kieu: 'vang', lyDo: lyDo.trim() });
          setDangXin(false);
        }}>
          <label htmlFor={`ly-do-${b.id}`} className="block text-base font-semibold text-[#1f45b5]">Lý do xin vắng</label>
          <input id={`ly-do-${b.id}`} autoFocus value={lyDo} maxLength={120} onChange={e => { setLyDo(e.target.value); setLoi(''); }} aria-invalid={!!loi} aria-describedby={loi ? `loi-${b.id}` : undefined}
            className="mt-1.5 min-h-12 w-full rounded-xl border-2 border-[#4a63a8] px-4 text-base text-slate-800 outline-none focus:border-[#1f45b5] focus:ring-4 focus:ring-[#4a6fd1]/50 aria-invalid:border-[#b42318]" />
          {loi && <p id={`loi-${b.id}`} role="alert" className="mt-1.5 text-base font-semibold text-[#b42318]">{loi}</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="submit" className={nutNho}>Lưu lý do</button>
            <button type="button" onClick={() => { setDangXin(false); setLoi(''); }} className={nutNho}>Hủy</button>
          </div>
        </form>
      )}
      {!dangXin && (
        <div className="mt-4 flex flex-wrap gap-2">
          {traLoi ? <button type="button" onClick={() => doi()} className={nutNho}>Chọn lại</button> : (
            <>
              <button type="button" onClick={() => doi({ kieu: 'tham-gia' })} className={nutNho}><CircleCheck aria-hidden="true" size={18} /> Tham gia</button>
              <button type="button" onClick={() => { setLyDo(''); setDangXin(true); }} className={nutNho}>Xin vắng</button>
            </>
          )}
          <button type="button" onClick={() => taiLich(b)} aria-label={`Thêm ${b.ten} vào lịch`} className={nutNho}><CalendarPlus aria-hidden="true" size={18} /> Thêm vào lịch</button>
        </div>
      )}
    </li>
  );
}

export function LichMau({ ds, traLoi, doi }: { ds: Buoi[]; traLoi: Record<string, TraLoi | undefined>; doi: (id: string, t?: TraLoi) => void }) {
  return (
    <>
      <div className="mt-4"><NhanMau>Lịch mẫu, lựa chọn chưa được gửi đi</NhanMau></div>
      <ul className="mt-4 grid gap-4 xl:grid-cols-2">{ds.map(b => <TheLich key={b.id} b={b} traLoi={traLoi[b.id]} doi={t => doi(b.id, t)} />)}</ul>
    </>
  );
}

const THONG_BAO = [
  { id: 'tb-1', ten: 'Thông báo mẫu về lịch hoạt động', chu: 'Sau này, thay đổi về giờ hoặc địa điểm có thể hiện ở đây.' },
  { id: 'tb-2', ten: 'Thông báo mẫu về đợt quỹ', chu: 'Sau này, thời gian đóng quỹ có thể hiện ở đây.' },
];
export function ThongBaoMau({ daDoc, doc, kieu }: { daDoc: string[]; doc: (id: string) => void; kieu: string }) {
  const con = THONG_BAO.filter(t => !daDoc.includes(t.id));
  return (
    <section aria-labelledby="thong-bao" className="mt-5 rounded-2xl border-2 border-[#c9d6f5] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="thong-bao" className={`flex items-center gap-2 ${kieu}`}><Bell aria-hidden="true" size={22} /> Thông báo{con.length > 0 && ` (${con.length})`}</h3>
        <NhanMau />
      </div>
      <div role="status">{!con.length && <p className="mt-2 text-base leading-7 text-slate-700">Bạn đã đọc hết thông báo.</p>}</div>
      <ul className="divide-y divide-[#dbe4f8]">
        {con.map(t => (
          <li key={t.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 last:pb-0">
            <div className="min-w-0 flex-1 basis-60 text-base leading-6"><p className="font-semibold text-slate-800">{t.ten}</p><p className="text-slate-700">{t.chu}</p></div>
            <button type="button" onClick={() => doc(t.id)} aria-label={`Đánh dấu đã đọc: ${t.ten}`} className="min-h-11 text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline">Đã đọc</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
