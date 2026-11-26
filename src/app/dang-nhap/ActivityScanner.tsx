import { useEffect, useRef, useState } from 'react';
import { Camera, ScanLine, X } from 'lucide-react';

export default function ActivityScanner({ onScan }: { onScan: (value: string) => string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [camera, setCamera] = useState(false);
  const [message, setMessage] = useState('');
  const [value, setValue] = useState('');

  useEffect(() => {
    if (!camera) return;
    let cancelled = false;
    let stream: MediaStream | undefined;
    let timer: number | undefined;
    const player = video.current;
    async function start() {
      if (!player || !navigator.mediaDevices?.getUserMedia) throw new Error();
      const { default: decode } = await import('jsqr');
      if (cancelled) return;
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
      if (cancelled) { stream.getTracks().forEach(track => track.stop()); return; }
      player.srcObject = stream;
      await player.play();
      if (cancelled) return;
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d', { willReadFrequently: true });
      if (!context) throw new Error();
      timer = window.setInterval(() => {
        if (player.readyState < 2 || !player.videoWidth) return;
        const scale = Math.min(1, 720 / Math.max(player.videoWidth, player.videoHeight));
        canvas.width = Math.round(player.videoWidth * scale);
        canvas.height = Math.round(player.videoHeight * scale);
        context.drawImage(player, 0, 0, canvas.width, canvas.height);
        const frame = context.getImageData(0, 0, canvas.width, canvas.height);
        const result = decode(frame.data, frame.width, frame.height);
        if (result) {
          window.clearInterval(timer);
          setCamera(false);
          setMessage(onScan(result.data));
        }
      }, 220);
    }
    start().catch(() => {
      if (!cancelled) { setCamera(false); setMessage('Không mở được camera. Hãy cho phép dùng camera hoặc nhập mã hoạt động bên dưới.'); }
    });
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      stream?.getTracks().forEach(track => track.stop());
      if (player) player.srcObject = null;
    };
  }, [camera, onScan]);

  return <>
    <button type="button" aria-haspopup="dialog" className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-bold text-brand-strong" onClick={() => {
      setValue(''); setMessage(''); dialog.current?.showModal(); setCamera(true);
    }}><ScanLine size={18} aria-hidden="true" />Quét mã điểm danh</button>
    <dialog ref={dialog} onClose={() => setCamera(false)} aria-labelledby="activity-scan-title" className="fixed inset-0 m-auto max-h-[88svh] w-[min(92vw,24rem)] overflow-auto rounded-3xl bg-white p-5 text-ink shadow-xl backdrop:bg-slate-950/50">
      <div className="flex items-center justify-between gap-2">
        <h3 id="activity-scan-title" className="text-xl font-bold">Điểm danh hoạt động</h3>
        <button aria-label="Đóng máy quét" type="button" className="grid size-11 place-items-center" onClick={() => dialog.current?.close()}><X size={20} /></button>
      </div>
      <p className="mb-3 text-sm text-muted-ink">Điểm danh thử bằng mã QR của ca. Điểm mẫu được lưu trên trình duyệt này.</p>
      {camera ? <video ref={video} muted playsInline className="aspect-square w-full rounded-2xl bg-ink object-cover" aria-label="Camera quét mã hoạt động" /> :
        <button type="button" className="flex min-h-11 items-center gap-2 rounded-xl bg-sky-50 px-3 text-sm font-semibold text-brand-strong" onClick={() => { setMessage(''); setCamera(true); }}><Camera size={17} />Mở camera</button>}
      <form className="mt-3" onSubmit={event => { event.preventDefault(); setCamera(false); setMessage(onScan(value)); }}>
        <label htmlFor="activity-code" className="text-sm font-semibold">Nhập mã hoạt động</label>
        <div className="mt-1 flex gap-2">
          <input id="activity-code" required maxLength={256} autoComplete="off" value={value} onChange={event => setValue(event.target.value)} className="min-h-11 min-w-0 flex-1 rounded-xl border border-slate-200 px-3 text-base" />
          <button className="rounded-xl bg-brand-strong px-3 text-sm font-semibold text-white">Điểm danh</button>
        </div>
      </form>
      <p role="status" className="mt-3 text-sm font-semibold empty:hidden">{message}</p>
    </dialog>
  </>;
}
