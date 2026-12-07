'use client';

import { useEffect, useRef, useState } from 'react';
import { CircleAlert, CircleCheck, Clock, ImageUp, RefreshCw } from 'lucide-react';
import type { CardMember } from '@/lib/member-card';

// Đăng kí làm thẻ thành viên. Thông tin in trên thẻ lấy từ hồ sơ ở trang quản trị; thành viên chọn ảnh,
// căn ảnh, ghi chú chỗ sai rồi gửi. BCH duyệt và in thẻ.
type ThongTin = Omit<CardMember, 'portrait' | 'notice' | 'zoom' | 'x' | 'y'>;
type DangKy = { trangThai: 'cho' | 'duyet' | 'tra-lai'; ghiChu: string; phanHoi: string; zoom: number; x: number; y: number; anhMoi: boolean; ky?: number };
// batBuoc: có dây trong kỳ nên bắt buộc làm thẻ mới (tặng kèm dây); duocGui: được gửi, sửa đăng kí lúc này
type Dot = { so?: number; ten: string; mo: boolean; chot: boolean; batBuoc?: boolean; duocGui?: boolean };
type DuLieu = { the: ThongTin; dangKy: DangKy | null; anh: string | null; dot?: Dot };
const duocGui = (d?: Dot) => !!(d?.duocGui ?? d?.mo);
/** Có dây trong kỳ mà chưa gửi đăng kí thẻ của kỳ này (thẻ kỳ trước không tính). */
const canGuiMoi = (d: DuLieu) => !!d.dot?.batBuoc && (!d.dangKy || d.dangKy.ky !== d.dot.so);

const ANH_TOI_DA = 200_000;
const oNhap = 'w-full rounded-xl border-2 border-[#4a63a8] bg-white px-4 py-3 text-base text-slate-800 outline-none focus:border-[#1f45b5] focus:ring-4 focus:ring-[#4a6fd1]/50';

async function goi(viec: 'the' | 'dang-ky-the', duLieu: Record<string, unknown> = {}) {
  try {
    const res = await fetch(`/api/thanh-vien/${viec}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(duLieu) });
    const kq = await res.json().catch(() => ({}));
    return res.ok && kq.the ? { duLieu: kq as DuLieu } : { loi: String(kq.loi || 'Chưa xử lý được. Bạn thử lại nhé.'), hetPhien: res.status === 401 };
  } catch {
    return { loi: 'Không kết nối được. Bạn thử lại nhé.' };
  }
}

/** Thu ảnh về cạnh dài tối đa 800 px, WebP dưới 200 KB, ngay trong trình duyệt. Trả về data URL. */
async function thuNhoAnh(file: File) {
  if (!/^image\/(jpeg|png|webp|heic|heif)$/.test(file.type)) throw Error('Bạn chọn ảnh JPEG, PNG hoặc WebP nhé.');
  const bmp = await createImageBitmap(file).catch(() => { throw Error('Không đọc được ảnh này. Bạn thử ảnh khác nhé.'); });
  for (const canh of [800, 640, 480]) {
    const tiLe = Math.min(1, canh / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * tiLe);
    c.height = Math.round(bmp.height * tiLe);
    c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
    for (const chatLuong of [0.86, 0.75, 0.6]) {
      const blob = await new Promise<Blob | null>(xong => c.toBlob(xong, 'image/webp', chatLuong));
      // Trình duyệt không hỗ trợ WebP thì trả PNG: bỏ qua, dùng JPEG
      const anh = blob?.type === 'image/webp' ? blob : await new Promise<Blob | null>(xong => c.toBlob(xong, 'image/jpeg', chatLuong));
      if (anh && anh.size <= ANH_TOI_DA) {
        bmp.close();
        return await new Promise<string>((xong, loi) => { const r = new FileReader(); r.onload = () => xong(String(r.result)); r.onerror = loi; r.readAsDataURL(anh); });
      }
    }
  }
  bmp.close();
  throw Error('Ảnh quá lớn. Bạn chọn ảnh khác nhé.');
}

function TrangThai({ dk }: { dk: DangKy }) {
  const [Hinh, chu, kieu] = dk.trangThai === 'duyet' ? [CircleCheck, 'Thẻ đã được duyệt. BCH sẽ in và phát thẻ cho bạn.', 'bg-[#dff3e4] text-[#13703a]']
    : dk.trangThai === 'tra-lai' ? [CircleAlert, 'BCH trả lại đăng kí, bạn sửa rồi gửi lại nhé.', 'bg-[#fff4f2] text-[#b42318]']
    : [Clock, 'Đã gửi đăng kí, đang chờ BCH duyệt.', 'bg-[#fff4d6] text-[#5c3800]'];
  return (
    <div className={`mt-4 rounded-xl px-4 py-3 text-base leading-6 ${kieu}`}>
      <p className="flex items-center gap-2 font-bold"><Hinh aria-hidden="true" size={20} className="shrink-0" /> {chu}</p>
      {dk.phanHoi && <p className="mt-1 break-words">BCH nhắn: {dk.phanHoi}</p>}
    </div>
  );
}

export default function TheThanhVien({ kieu, hetPhien }: { kieu: string; hetPhien: () => void }) {
  const [duLieu, setDuLieu] = useState<DuLieu | null>(null);
  const [loi, setLoi] = useState('');
  const [xong, setXong] = useState('');
  const [dangGui, setDangGui] = useState(false);
  const [sua, setSua] = useState(false);
  const [anhMoi, setAnhMoi] = useState<string | null>(null);
  const [can, setCan] = useState({ zoom: 1, x: 0, y: 0 });
  const [ghiChu, setGhiChu] = useState('');
  const [dungThe, setDungThe] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);

  function nhan(d: DuLieu) {
    setDuLieu(d);
    setAnhMoi(null);
    setCan({ zoom: d.dangKy?.zoom ?? 1, x: d.dangKy?.x ?? 0, y: d.dangKy?.y ?? 0 });
    setGhiChu(d.dangKy?.ghiChu ?? '');
    setSua(duocGui(d.dot) && (!d.dangKy || d.dangKy.trangThai === 'tra-lai' || canGuiMoi(d)));
  }

  const nhanKetQua = (kq: Awaited<ReturnType<typeof goi>>) => {
    if ('duLieu' in kq && kq.duLieu) nhan(kq.duLieu);
    else { setLoi(kq.loi ?? ''); if (kq.hetPhien) hetPhien(); }
  };
  const tai = () => { setLoi(''); void goi('the').then(nhanKetQua); };
  useEffect(() => {
    let conMo = true;
    void goi('the').then(kq => { if (conMo) nhanKetQua(kq); });
    return () => { conMo = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chỉ tải một lần khi mở mục
  }, []);

  const anh = anhMoi ?? duLieu?.anh ?? '';
  useEffect(() => {
    if (!duLieu || !canvas.current) return;
    let conDung = true;
    const dich = canvas.current;
    setDungThe('Đang dựng thẻ…');
    (async () => {
      const { drawCard } = await import('@/lib/draw-member-card');
      const tam = document.createElement('canvas');
      await drawCard(tam, { ...duLieu.the, portrait: anh, ...can });
      if (!conDung) return;
      dich.width = tam.width;
      dich.height = tam.height;
      dich.getContext('2d')!.drawImage(tam, 0, 0);
      setDungThe('');
    })().catch(() => { if (conDung) setDungThe('Chưa dựng được thẻ xem trước.'); });
    return () => { conDung = false; };
  }, [duLieu, anh, can]);

  async function chonAnh(file: File | undefined) {
    if (!file) return;
    setLoi('');
    try { setAnhMoi(await thuNhoAnh(file)); setCan({ zoom: 1, x: 0, y: 0 }); }
    catch (e) { setLoi((e as Error).message); }
  }

  async function gui() {
    if (!anh) return setLoi('Bạn tải ảnh chân dung lên trước nhé.');
    setDangGui(true); setLoi(''); setXong('');
    const kq = await goi('dang-ky-the', { ...can, ghiChu, ...(anhMoi && { anh: anhMoi.split(',')[1] }) });
    setDangGui(false);
    if ('duLieu' in kq && kq.duLieu) { nhan(kq.duLieu); setXong('Đã gửi đăng kí làm thẻ.'); }
    else { setLoi(kq.loi ?? ''); if (kq.hetPhien) hetPhien(); }
  }

  if (!duLieu) return (
    <div role="status" className="mt-4 text-base text-slate-700">
      {loi ? <><p className="font-semibold text-[#b42318]">{loi}</p><button type="button" onClick={tai} className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-semibold text-[#1f45b5]"><RefreshCw aria-hidden="true" size={18} /> Thử lại</button></> : 'Đang tải thẻ của bạn…'}
    </div>
  );

  const dk = duLieu.dangKy;
  const dangMo = duocGui(duLieu.dot);
  const batBuoc = dangMo && canGuiMoi(duLieu);
  const thanhKeo = (nhanTen: string, khoa: 'zoom' | 'x' | 'y', min: number, max: number) => (
    <label className="block text-base font-semibold text-[#1f45b5]">{nhanTen}
      <input type="range" min={min} max={max} step={0.01} value={can[khoa]} onChange={e => setCan(c => ({ ...c, [khoa]: Number(e.target.value) }))} className="mt-1 block w-full accent-[#1f45b5]" />
    </label>
  );

  return (
    <div className="mt-2">
      {batBuoc ? <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#fff4d6] px-4 py-3 text-base font-bold leading-6 text-[#5c3800]">
        <CircleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0" /> Bạn có dây trong {duLieu.dot?.ten || 'kỳ này'} nên được tặng thẻ mới và bắt buộc làm thẻ. Bạn gửi ảnh, căn ảnh rồi bấm gửi đăng kí nhé.
      </p> : dk && <TrangThai dk={dk} />}
      {xong && <p role="status" className="mt-3 text-base font-semibold text-[#13703a]">{xong}</p>}
      <div className="mt-5 grid items-start gap-6 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <figure>
          <canvas ref={canvas} width={770} height={1140} aria-label={`Bản xem trước thẻ của ${duLieu.the.name}`} className="h-auto w-full rounded-xl border border-[#c9d6f5] bg-white shadow-md" />
          <figcaption role="status" className="mt-2 text-base text-slate-700">{dungThe || (!anh && 'Chưa có ảnh. Thẻ đang dùng hình tạm.')}</figcaption>
        </figure>

        {!sua ? (
          <div>
            <h3 className={kieu}>{dk ? 'Thẻ của bạn' : 'Đăng kí làm thẻ thành viên'}</h3>
            {dangMo ? <>
              <p className="mt-2 text-base leading-7 text-slate-700">Muốn đổi ảnh hoặc báo thông tin sai, bạn bấm Sửa đăng kí. Gửi lại thì BCH sẽ duyệt lại.</p>
              <button type="button" onClick={() => { setSua(true); setXong(''); }} className="mt-3 inline-flex min-h-12 items-center justify-center rounded-full border-2 border-[#1f45b5] px-5 text-lg font-bold text-[#1f45b5] hover:bg-[#f4f7fd]">Sửa đăng kí</button>
            </> : <p className="mt-3 rounded-xl bg-[#f4f7fd] px-4 py-3 text-base leading-7 text-[#17368f]">
              {duLieu.dot?.chot ? 'BCH đã chốt danh sách thẻ đợt này, nên chưa gửi hay sửa đăng kí được.' : 'Chưa mở đăng kí làm thẻ.'} Khi BCH mở đợt làm thẻ, bạn quay lại mục này để đăng kí nhé.
            </p>}
          </div>
        ) : (
          <fieldset disabled={dangGui} className="grid gap-4">
            <legend className={kieu}>{dk ? 'Sửa đăng kí làm thẻ' : 'Đăng kí làm thẻ thành viên'}</legend>
            <p className="text-base leading-7 text-slate-700">Họ tên, chi hội, chức vụ và tổ lấy từ hồ sơ của Đội. Thông tin nào sai, bạn ghi vào ô ghi chú để BCH sửa giúp.</p>
            <label className="inline-flex min-h-12 w-fit cursor-pointer items-center gap-2 rounded-full border-2 border-[#1f45b5] px-5 text-lg font-bold text-[#1f45b5] hover:bg-[#f4f7fd] focus-within:ring-4 focus-within:ring-[#4a6fd1]/50">
              <ImageUp aria-hidden="true" size={22} /> {anh ? 'Đổi ảnh khác' : 'Tải ảnh chân dung'}
              <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={e => { void chonAnh(e.target.files?.[0]); e.target.value = ''; }} />
            </label>
            <p className="-mt-2 text-base leading-6 text-slate-600">Ảnh rõ mặt, nhìn thẳng. Ảnh được thu nhỏ ngay trên máy bạn trước khi gửi.</p>
            {anh && <div className="grid gap-3">
              {thanhKeo('Phóng to', 'zoom', 1, 3)}
              {thanhKeo('Dịch ngang', 'x', -1, 1)}
              {thanhKeo('Dịch dọc', 'y', -1, 1)}
            </div>}
            <label className="block text-base font-semibold text-[#1f45b5]">Ghi chú cho BCH (không bắt buộc)
              <textarea maxLength={300} rows={3} value={ghiChu} onChange={e => setGhiChu(e.target.value)} placeholder="Ví dụ: Chi hội đúng là Sư phạm Toán K48A" className={`mt-1.5 ${oNhap}`} />
            </label>
            {loi && <p role="alert" className="text-base font-semibold text-[#b42318]">{loi}</p>}
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <button type="button" onClick={() => void gui()} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1f45b5] px-6 text-lg font-bold text-white hover:bg-[#17368f] disabled:bg-[#4a63a8]">{dangGui ? 'Đang gửi…' : dk && !batBuoc ? 'Gửi lại đăng kí' : 'Đăng kí làm thẻ'}</button>
              {dk && !batBuoc && <button type="button" onClick={() => nhan(duLieu)} className="min-h-12 text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline">Hủy</button>}
            </div>
          </fieldset>
        )}
      </div>
    </div>
  );
}
