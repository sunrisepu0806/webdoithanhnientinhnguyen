'use client';

import { useEffect, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CircleAlert, CircleCheck, FlaskConical, Lock, RefreshCw, Shirt } from 'lucide-react';
import DangKyAo, { type DangKy } from './DangKyAo';

// Phiếu lấy từ sổ thu của trang quản trị, qua máy chủ web chính. Trình duyệt chỉ gửi lựa chọn mua thêm;
// máy chủ quản trị xác định thành viên theo phiên đăng nhập.
type Khoan = 'ao' | 'day' | 'quy';
type Phieu = {
  // cachThu: 'thu-cong' là thủ quỹ tự nhận tiền và ghi nhận, không có QR
  ky: { so: number; ten: string; trangThai: 'nhap' | 'mo' | 'dong'; cachThu: 'sepay' | 'thu-cong' | 'ca-hai'; huongDan: string; hanDong?: string };
  loai: 'moi' | 'cu'; khoan: { khoan: Khoan; soTien: number }[]; tong: number; daNop: number; dangKiemTra: boolean;
  dongDu?: boolean; daTich?: Khoan[]; // tổ trưởng tích từng mục đã nộp
  giaMuaThem: { ao: number; day: number } | null; chonDuoc: boolean; ma: string | null;
  coAo: boolean; ao: DangKy | null; doiSize: boolean;
  thieuGia: Khoan[]; // kỳ còn đăng ký trước: khoản chưa có giá
};
// Bản thử trên máy: hiện nhãn thử và mẫu QR chuyển khoản. Web thật chỉ thu tay qua tổ trưởng.
const BAN_THU = process.env.NODE_ENV === 'development';
const TEN: Record<Khoan, string> = { ao: 'Áo', day: 'Dây', quy: 'Quỹ' };
const tien = (n: number) => n.toLocaleString('vi-VN') + 'đ';
const daDu = (p: Phieu) => p.dongDu ?? p.daNop > 0;
const gia = (n: number) => (n > 0 ? tien(n) : 'Báo sau');

async function goi(viec: 'quy' | 'quy-chon' | 'quy-size', duLieu: Record<string, unknown> = {}) {
  try {
    const res = await fetch(`/api/thanh-vien/${viec}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(duLieu) });
    const kq = await res.json().catch(() => ({}));
    return res.ok ? { phieu: kq.phieu as Phieu[] } : { loi: String(kq.loi || 'Chưa xử lý được. Bạn thử lại nhé.') };
  } catch {
    return { loi: 'Không kết nối được. Bạn thử lại nhé.' };
  }
}

function TrangThai({ p }: { p: Phieu }) {
  const [ten, kieu] = p.ky.trangThai === 'nhap' ? ['Đang đăng ký', 'bg-[#dbe4f8] text-[#17368f]'] : daDu(p) ? ['Đã đóng đủ', 'bg-[#dff3e4] text-[#13703a]'] : p.daNop ? ['Đã đóng một phần', 'bg-[#fff4d6] text-[#5c3800]'] : p.dangKiemTra ? ['Đang kiểm tra', 'bg-[#fff4d6] text-[#5c3800]']
    : p.ky.trangThai === 'dong' ? ['Chưa đóng, đợt thu đã đóng', 'bg-[#fff4f2] text-[#b42318]'] : ['Chưa đóng', 'bg-[#dbe4f8] text-[#17368f]'];
  return <span className={`rounded-lg px-3 py-1 text-base font-bold ${kieu}`}>{ten}</span>;
}

export default function QuyThanhVien({ kieu }: { kieu: string }) {
  const [ds, setDs] = useState<Phieu[] | null>(null);
  const [loi, setLoi] = useState('');
  const [dangGui, setDangGui] = useState(false);
  const khoa = useRef(false);

  async function chay(viec: () => ReturnType<typeof goi>) {
    if (khoa.current) return false;
    khoa.current = true;
    setDangGui(true);
    setLoi('');
    const kq = await viec();
    const xong = 'phieu' in kq && !!kq.phieu;
    if (xong) setDs(kq.phieu!);
    else setLoi(kq.loi ?? '');
    khoa.current = false;
    setDangGui(false);
    return xong;
  }

  useEffect(() => {
    let bo = false;
    void goi('quy').then(kq => {
      if (bo) return;
      if ('phieu' in kq && kq.phieu) setDs(kq.phieu);
      else setLoi(kq.loi ?? '');
    });
    return () => { bo = true; };
  }, []);

  return (
    <>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        {BAN_THU ? <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#fff4d6] px-2.5 py-1 text-base leading-5 font-semibold text-[#5c3800]"><FlaskConical aria-hidden="true" size={16} className="shrink-0" /> Bản thử, không chuyển tiền thật</span> : <span />}
        <button type="button" disabled={dangGui} onClick={() => void chay(() => goi('quy'))} className="inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline disabled:opacity-60"><RefreshCw aria-hidden="true" size={18} /> Tải lại phiếu</button>
      </div>
      <div aria-live="polite">{loi && <p role="alert" className="mt-4 flex items-start gap-2 rounded-xl bg-[#fff4f2] px-4 py-3 text-base font-semibold text-[#b42318]"><CircleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0" /> {loi}</p>}</div>
      {!ds && !loi && <p role="status" className="mt-4 text-base text-slate-700">Đang mở phiếu…</p>}
      {ds && !ds.length && <p className="mt-4 rounded-2xl bg-[#f4f7fd] p-5 text-base leading-7 text-slate-700">Chưa có đợt thu nào cho bạn. Khi Ban Chấp hành mở thu, phiếu của bạn sẽ hiện ở đây.</p>}
      {ds?.map((p, i) => (
        <section key={p.ky.so} aria-labelledby={`phieu-${p.ky.so}`} className="mt-4 rounded-2xl border-2 border-[#c9d6f5] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 id={`phieu-${p.ky.so}`} className={kieu}>{p.ky.ten}</h3>
            <TrangThai p={p} />
          </div>
          <p className="mt-1 text-base text-slate-700">{p.loai === 'moi' ? 'Thành viên mới: bắt buộc đóng áo, dây và quỹ.' : 'Thành viên cũ: bắt buộc đóng quỹ, áo và dây chỉ mua nếu muốn.'}</p>
          {i === 0 && p.ky.trangThai !== 'dong' && p.khoan.some(k => k.khoan === 'day') && <p className="mt-2 rounded-xl bg-[#fff4d6] px-4 py-3 text-base font-semibold leading-6 text-[#5c3800]">Có dây thì được tặng thẻ thành viên mới và bắt buộc làm thẻ. Bạn vào mục Thẻ để gửi ảnh nhé.</p>}
          {p.ky.trangThai === 'nhap' && <p className="mt-2 rounded-xl bg-[#f4f7fd] px-4 py-3 text-base leading-6 text-slate-800">Đội đang nhận đăng ký áo, dây để đặt xưởng. Bạn đăng ký trước, khi thủ quỹ mở thu mới nộp tiền.</p>}
          <dl className="mt-4 max-w-md space-y-2 text-base leading-6">
            {p.khoan.map(k => <div key={k.khoan} className="flex justify-between gap-4"><dt className="text-slate-700">{TEN[k.khoan]}</dt><dd className="font-semibold text-slate-800 tabular-nums">{gia(k.soTien)}</dd></div>)}
            <div className="flex items-baseline justify-between gap-4 border-t-2 border-[#c9d6f5] pt-2"><dt className="font-bold text-[#1f45b5]">Tổng</dt><dd className="text-2xl font-bold text-[#1f45b5] tabular-nums">{p.khoan.some(k => !k.soTien) ? 'Báo sau' : tien(p.tong)}</dd></div>
          </dl>

          {p.giaMuaThem && (p.chonDuoc || p.khoan.length > 1) && (
            <fieldset disabled={dangGui || !p.chonDuoc} className="mt-4 max-w-md">
              <legend className="font-semibold text-[#1f45b5]">Mua thêm nếu muốn</legend>
              {(['ao', 'day'] as const).map(k => (
                <label key={k} className="flex min-h-11 items-center justify-between gap-3 text-base text-slate-800">
                  <span className="flex items-center gap-2.5"><input type="checkbox" checked={p.khoan.some(x => x.khoan === k)} onChange={e => void chay(() => goi('quy-chon', { ky: p.ky.so, khoan: k, mua: e.target.checked }))} className="size-5 accent-[#1f45b5]" /> {TEN[k]}</span>
                  <span className="tabular-nums">{gia(p.giaMuaThem![k])}</span>
                </label>
              ))}
              <p className="text-base leading-6 text-slate-700">{p.chonDuoc ? (p.ky.trangThai === 'nhap' ? 'Chọn trước để Đội đặt xưởng đủ số lượng.' : 'Chọn xong rồi mới nộp tiền.')
                : p.ky.trangThai === 'dong' ? 'Đợt thu đã đóng.' : p.daNop || p.dangKiemTra ? 'Không đổi được sau khi đã nộp tiền.'
                : 'Thủ quỹ đã chốt danh sách gửi xưởng. Bạn liên hệ thủ quỹ nếu cần đổi.'}</p>
            </fieldset>
          )}

          {p.coAo && <DangKyAo key={`${p.ky.so}-${p.ao?.kieu}-${p.ao?.size}`} ao={p.ao} doiDuoc={p.doiSize} lyDoKhoa={p.ky.trangThai === 'dong' ? 'Đợt thu đã đóng.' : 'Thủ quỹ đã chốt size gửi xưởng.'} dangGui={dangGui} luu={dk => chay(() => goi('quy-size', { ky: p.ky.so, ...dk }))} />}
          {p.coAo && <p className="mt-2 text-base leading-6 text-slate-700">Dây không cần chọn size.</p>}

          {p.ma && p.ky.cachThu === 'thu-cong' ? (
            <div className="mt-5 rounded-2xl bg-[#f4f7fd] p-4 text-base leading-7 text-slate-800">
              <p className="font-bold text-[#1f45b5]">Cách nộp</p>
              <p className="whitespace-pre-line">{p.ky.huongDan}</p>
              <p className="mt-2">Tổng cần nộp <strong className="tabular-nums">{tien(p.tong)}</strong>. Nộp cho tổ trưởng của bạn; tổ trưởng nhận tiền mục nào sẽ tích mục đó.</p>
              {p.ky.hanDong && !daDu(p) && <p className="font-bold text-[#17368f]">Hạn đóng: {p.ky.hanDong.split('-').reverse().join('/')}</p>}
              <p>Nộp đủ các mục thì phiếu chuyển thành Đã đóng đủ.</p>
              {BAN_THU && <p className="font-bold text-[#b42318]">Bản thử: không nộp tiền thật.</p>}
            </div>
          ) : p.ma && BAN_THU ? (
            <div className="mt-5 grid items-center gap-4 rounded-2xl bg-[#f4f7fd] p-4 sm:grid-cols-[auto_minmax(0,1fr)]">
              <div className="mx-auto w-fit rounded-xl bg-white p-2"><QRCodeSVG value={`THU NGHIEM - KHONG CHUYEN TIEN - ${p.ma}`} size={140} level="M" title="Mã QR thử nghiệm, không dùng để chuyển tiền" /></div>
              <div className="text-base leading-7 text-slate-800">
                <p>Chuyển đúng <strong className="tabular-nums">{tien(p.tong)}</strong> trong một lần, ghi nội dung:</p>
                <p className="text-xl font-bold tracking-wide text-[#1f45b5] select-all">{p.ma}</p>
                {p.ky.huongDan && <p className="whitespace-pre-line text-slate-700">{p.ky.huongDan}</p>}
                <p className="font-bold text-[#b42318]">Bản thử: không chuyển tiền vào mã này.</p>
              </div>
            </div>
          ) : (
            <p className="mt-5 flex items-center gap-2 rounded-2xl bg-[#f4f7fd] p-4 text-base font-semibold text-[#17368f]">
              {p.ky.trangThai === 'nhap' ? <><Lock aria-hidden="true" size={20} className="shrink-0" /> Chưa thu tiền. Khi thủ quỹ mở thu, cách nộp tiền sẽ hiện ở đây.</>
                : daDu(p) ? <><CircleCheck aria-hidden="true" size={20} className="shrink-0 text-[#16883f]" /> Cảm ơn bạn đã đóng đủ.</>
                : p.daNop ? <><CircleAlert aria-hidden="true" size={20} className="shrink-0" /> Đã nộp {(p.daTich ?? []).map(k => TEN[k].toLowerCase()).join(', ')}. Còn {p.khoan.filter(x => !(p.daTich ?? []).includes(x.khoan)).map(x => `${TEN[x.khoan].toLowerCase()} ${tien(x.soTien)}`).join(', ')}{p.ky.trangThai === 'mo' ? ', bạn nộp tiếp cho tổ trưởng.' : '.'}</>
                : p.coAo && !p.ao && p.ky.trangThai === 'mo' && !p.dangKiemTra ? <><Shirt aria-hidden="true" size={20} className="shrink-0" /> {p.ky.cachThu === 'thu-cong' ? 'Chọn size áo ở trên trước khi nộp tiền.' : 'Chọn size áo ở trên để nhận mã chuyển khoản.'}</>
                : p.dangKiemTra ? <><CircleAlert aria-hidden="true" size={20} className="shrink-0" /> Khoản bạn chuyển chưa đúng số tiền. Thủ quỹ đang kiểm tra, bạn đừng chuyển thêm.</>
                  : <><Lock aria-hidden="true" size={20} className="shrink-0" /> Đợt thu đã đóng. Bạn liên hệ thủ quỹ nếu còn khoản chưa đóng.</>}
            </p>
          )}
          {i === 0 && ds.length > 1 && <h3 className="sr-only">Các kỳ trước</h3>}
        </section>
      ))}
      {ds && ds.some(p => p.ky.cachThu !== 'thu-cong') && <p className="mt-4 text-base leading-7 text-slate-700">Chuyển khoản thiếu hoặc dư sẽ không được tự ghi nhận. Mỗi kỳ có một mã riêng, nên hãy ghi đúng mã của kỳ cần đóng.</p>}
    </>
  );
}
