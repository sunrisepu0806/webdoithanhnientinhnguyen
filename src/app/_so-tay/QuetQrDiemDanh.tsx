'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { CircleAlert, CircleCheck, ScanLine, X, ZoomIn } from 'lucide-react';
import type { Html5Qrcode } from 'html5-qrcode';
import { docLienTuc, mucZoom } from '@/lib/doc-qr-xa';

// Thành viên mở camera ngay trong khu thành viên, quét QR đang chiếu ở buổi hoạt động.
// Đọc được mã là điểm danh luôn; lỗi thì cho quét lại.
type KetQua = { daCo: boolean; hoatDong: string; buoi: string; ngay: string };
const ngayVN = (iso: string) => iso.split('-').reverse().join('/');

/** Lấy mã điểm danh từ nội dung QR: đường dẫn ?diem-danh=… của web này. */
export function maTuQr(noiDung: string) {
  try {
    const ma = new URL(noiDung.trim()).searchParams.get('diem-danh') ?? '';
    return /^[a-f0-9]{20}\.\d{1,12}\.[\w-]{10}$/.test(ma) ? ma : '';
  } catch { return ''; }
}

function loiCamera(e: unknown) {
  const ten = (e as { name?: string })?.name ?? String(e);
  if (/NotAllowed|Permission/i.test(ten)) return 'Bạn chưa cho trang dùng camera. Hãy bật quyền camera cho trình duyệt rồi bấm thử lại.';
  if (/NotFound|Overconstrained/i.test(ten)) return 'Không tìm thấy camera trên thiết bị này.';
  if (/NotReadable|TrackStart/i.test(ten)) return 'Camera đang bị ứng dụng khác dùng. Hãy tắt ứng dụng đó rồi thử lại.';
  return 'Chưa mở được camera. Bạn có thể dùng ứng dụng Camera của điện thoại để quét QR.';
}

// Trình duyệt bên trong ứng dụng (Zalo, Facebook, Messenger, Instagram) hay không cho phát camera ngay trong trang
const trongUngDung = () => /Zalo|FBAN|FBAV|FB_IAB|FBIOS|Messenger|Instagram|Line\//i.test(navigator.userAgent);
const CACH_KHAC = 'bạn mở trang bằng Safari hoặc Chrome (bấm ⋯ rồi chọn Mở bằng trình duyệt), hoặc dùng ứng dụng Camera của điện thoại quét QR đang chiếu: mở link là điểm danh luôn.';

function KhungCamera({ docDuoc, baoLoi, bungToanManHinh }: { docDuoc: (noiDung: string) => void; baoLoi: (loi: string) => void; bungToanManHinh: () => void }) {
  const id = `quet-qr-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const goiLai = useRef({ docDuoc, baoLoi, bungToanManHinh });
  const camera = useRef<MediaStreamTrack | null>(null);
  const [zoom, setZoom] = useState<{ min: number; max: number; step: number; dang: number } | null>(null);
  useEffect(() => { goiLai.current = { docDuoc, baoLoi, bungToanManHinh }; }, [docDuoc, baoLoi, bungToanManHinh]);
  useEffect(() => {
    let huy = false, may: Html5Qrcode | null = null, dungDoc = () => {};
    (async () => {
      if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
        return goiLai.current.baoLoi('Trình duyệt này không cho dùng camera. Hãy mở trang bằng Chrome hoặc Safari, hoặc quét bằng ứng dụng Camera của điện thoại.');
      }
      const { Html5Qrcode, Html5QrcodeSupportedFormats } = await import('html5-qrcode');
      if (huy) return;
      may = new Html5Qrcode(id, { formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE], verbose: false });
      // Thư viện tạo thẻ video rồi phát ngay. Gắn đủ thuộc tính phát trong trang trước lúc phát,
      // để iPhone (nhất là trình duyệt trong Zalo, Facebook) không bung video ra toàn màn hình.
      const phat = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) {
        if (this instanceof HTMLVideoElement && document.getElementById(id)?.contains(this)) {
          for (const ten of ['playsinline', 'webkit-playsinline', 'autoplay', 'muted', 'disablepictureinpicture']) this.setAttribute(ten, '');
          this.addEventListener('webkitbeginfullscreen', () => goiLai.current.bungToanManHinh(), { once: true });
        }
        return phat.call(this);
      };
      try {
        await may.start({ facingMode: 'environment' }, {
          fps: 10,
          // Xin hình nét hơn mặc định (thường chỉ 640 × 480) để đọc được QR chiếu ở xa
          videoConstraints: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } },
          qrbox: (w, h) => { const c = Math.floor(Math.min(w, h) * 0.75); return { width: c, height: c }; },
        }, text => { if (!huy) goiLai.current.docDuoc(text); }, () => {});
        const video = document.getElementById(id)?.querySelector('video');
        if (huy || !video) return;
        dungDoc = docLienTuc(video, text => { if (!huy) goiLai.current.docDuoc(text); });
        const track = (video.srcObject as MediaStream | null)?.getVideoTracks()[0];
        const muc = mucZoom(track);
        if (track && muc) { camera.current = track; setZoom({ ...muc, dang: muc.min }); }
      } catch (e) { if (!huy) goiLai.current.baoLoi(loiCamera(e)); }
      finally { HTMLMediaElement.prototype.play = phat; }
    })();
    return () => {
      huy = true;
      dungDoc();
      camera.current = null;
      const m = may;
      if (m) void (async () => { try { if (m.isScanning) await m.stop(); } catch { /* đã dừng */ } try { m.clear(); } catch { /* đã gỡ */ } })();
    };
  }, [id]);
  // Ô của thư viện phải cao đúng bằng video: lớp tối quanh khung quét phủ cả ô nhưng tính theo chiều cao video,
  // nên ép ô vuông thì webcam khung ngang bị lệch khung. Ô ngoài giữ chỗ lúc camera chưa lên.
  function phongTo(muc: number) {
    setZoom(z => z && { ...z, dang: muc });
    camera.current?.applyConstraints({ advanced: [{ zoom: muc } as MediaTrackConstraintSet] }).catch(() => setZoom(null));
  }
  return (
    <>
      <div className="grid min-h-48 place-items-center overflow-hidden rounded-2xl bg-slate-900">
        <div id={id} className="w-full" />
      </div>
      {zoom && <label className="mt-3 flex min-h-11 items-center gap-3 text-base font-semibold text-[#1f45b5]">
        <ZoomIn aria-hidden="true" size={22} className="shrink-0" /> Phóng to
        <input type="range" min={zoom.min} max={zoom.max} step={zoom.step} value={zoom.dang} onChange={e => phongTo(Number(e.target.value))} className="min-w-0 flex-1 accent-[#1f45b5]" />
      </label>}
    </>
  );
}

export default function QuetQrDiemDanh({ chuDay, xongThi, hetPhien }: { chuDay: string; xongThi: () => void; hetPhien: () => void }) {
  const hop = useRef<HTMLDialogElement>(null);
  const [mo, setMo] = useState(false);
  const [quet, setQuet] = useState(false);
  const [dang, setDang] = useState(false);
  const [loi, setLoi] = useState('');
  const [kq, setKq] = useState<KetQua | null>(null);
  const [nhacApp, setNhacApp] = useState(false);
  const daGui = useRef(false);

  function batDau() { daGui.current = false; setKq(null); setLoi(''); setQuet(true); }
  function moHop() { setMo(true); setNhacApp(trongUngDung()); batDau(); hop.current?.showModal(); }
  function dong() { setQuet(false); setMo(false); hop.current?.close(); }

  async function docDuoc(noiDung: string) {
    if (daGui.current) return;
    const ma = maTuQr(noiDung);
    if (!ma) return setLoi('Đây không phải QR điểm danh của Đội. Bạn đưa camera vào QR đang chiếu ở buổi hoạt động nhé.');
    daGui.current = true;
    setQuet(false); setDang(true); setLoi('');
    try {
      const res = await fetch('/api/thanh-vien/diem-danh', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ma }) });
      const du = await res.json().catch(() => ({}));
      if (res.status === 401) { dong(); return hetPhien(); }
      if (!res.ok || !du.ketQua) return setLoi(du.loi || 'Chưa điểm danh được. Bạn quét lại nhé.');
      setKq(du.ketQua);
      if (!du.ketQua.daCo) xongThi();
    } catch { setLoi('Không kết nối được. Bạn kiểm tra mạng rồi quét lại nhé.'); }
    finally { setDang(false); }
  }

  return (
    <>
      <button type="button" onClick={moHop} className={`mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-white px-4 text-lg font-bold text-white transition-colors hover:bg-white/10 ${chuDay}`}>
        <ScanLine aria-hidden="true" size={22} /> Quét QR điểm danh
      </button>
      <dialog ref={hop} aria-labelledby="ten-quet-qr" onClose={() => { setQuet(false); setMo(false); }}
        className="m-auto w-[min(26rem,calc(100%-2rem))] overflow-hidden rounded-3xl bg-white p-0 text-slate-800 backdrop:bg-slate-900/60">
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 id="ten-quet-qr" className={`text-2xl leading-tight font-extrabold text-[#1f45b5] ${chuDay}`}>Quét QR điểm danh</h2>
            <button type="button" aria-label="Đóng" onClick={dong} className="grid size-11 shrink-0 place-items-center rounded-full text-[#1f45b5] hover:bg-[#f4f7fd]"><X aria-hidden="true" size={24} /></button>
          </div>
          {nhacApp && quet && <p className="mt-3 rounded-xl bg-[#fff4d6] px-4 py-3 text-base leading-6 text-[#5c3800]">Bạn đang mở trang trong ứng dụng khác nên camera có thể bung ra toàn màn hình. Nếu vậy, {CACH_KHAC}</p>}
          {mo && quet && <div className="mt-4"><KhungCamera docDuoc={t => void docDuoc(t)} baoLoi={m => { setQuet(false); setLoi(m); }}
            bungToanManHinh={() => { setQuet(false); setLoi('Trình duyệt này mở camera ra toàn màn hình nên không quét trong trang được. Thay vào đó, ' + CACH_KHAC); }} /></div>}
          {quet && <p className="mt-3 text-base leading-6 text-slate-700">Đưa QR đang chiếu ở buổi hoạt động vào giữa khung. Đọc được mã là điểm danh luôn. Ngồi xa thì giữ yên máy hoặc phóng to nếu máy có thanh kéo.</p>}
          <div role="status" aria-live="polite">
            {dang && <p className="mt-4 text-lg font-semibold text-slate-700">Đang điểm danh…</p>}
            {kq && (
              <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#dff3e4] px-4 py-3 text-lg leading-7 font-semibold text-[#13703a]">
                <CircleCheck aria-hidden="true" size={24} className="mt-0.5 shrink-0" />
                <span>{kq.daCo ? 'Bạn đã điểm danh ca này rồi, không cộng thêm.' : 'Đã điểm danh!'} <span className="block font-normal text-slate-800">{kq.hoatDong} · {kq.buoi} {ngayVN(kq.ngay)}</span></span>
              </p>
            )}
          </div>
          {loi && <p role="alert" className="mt-4 flex items-start gap-2 rounded-xl bg-[#fff4f2] px-4 py-3 text-base leading-6 font-semibold text-[#b42318]"><CircleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0" /> {loi}</p>}
          {!quet && !dang && (
            <button type="button" onClick={kq ? dong : batDau} className={`mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#1f45b5] px-6 text-lg font-bold text-white hover:bg-[#17368f] ${chuDay}`}>
              {kq ? 'Xong' : 'Quét lại'}
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
