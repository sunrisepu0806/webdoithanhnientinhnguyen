import Image from 'next/image';
import { Camera, ChevronDown } from 'lucide-react';
import { useRef, useState, type ChangeEvent } from 'react';

export default function AvatarSettings({ avatar, onSave }: { avatar: string; onSave: (photo: string) => void }) {
  const [preview, setPreview] = useState('');
  const [message, setMessage] = useState('');
  const selection = useRef(0);

  async function selectPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    event.target.value = '';
    const current = ++selection.current;
    setPreview('');
    setMessage('Đang chuẩn bị ảnh…');
    const url = URL.createObjectURL(file);
    try {
      const photo = new window.Image();
      photo.src = url;
      await photo.decode();
      if (selection.current !== current) return;
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 384;
      const context = canvas.getContext('2d');
      if (!context) throw new Error();
      const side = Math.min(photo.naturalWidth, photo.naturalHeight);
      context.drawImage(photo, (photo.naturalWidth - side) / 2, (photo.naturalHeight - side) / 2, side, side, 0, 0, 384, 384);
      setPreview(canvas.toDataURL('image/webp', 0.85));
      setMessage('');
    } catch {
      if (selection.current === current) setMessage('Không đọc được ảnh. Bạn thử chọn ảnh JPG, PNG hoặc WebP nhé.');
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  return (
    <details className="group mb-3 rounded-2xl border border-sky-100 bg-sky-50">
      <summary className="flex cursor-pointer list-none items-center gap-3 p-4 font-semibold text-ink">
        <Camera size={20} className="text-brand-strong" /> Thay ảnh đại diện
        <ChevronDown size={17} className="ml-auto group-open:rotate-180" />
      </summary>
      <div className="space-y-3 px-4 pb-4">
        {(preview || avatar) && <Image src={preview || avatar} unoptimized width={96} height={96} alt={preview ? 'Xem trước ảnh đại diện mới' : 'Ảnh đại diện hiện tại'} className="size-24 rounded-full object-cover ring-4 ring-white" />}
        <label className="block text-sm font-medium text-muted-ink">Chọn ảnh từ thiết bị
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={selectPhoto} className="mt-2 block max-w-full text-sm file:mr-2 file:min-h-11 file:rounded-xl file:bg-white file:px-3 file:font-semibold file:text-brand-strong" />
        </label>
        {preview && <button type="button" onClick={() => { onSave(preview); setPreview(''); setMessage('Đã cập nhật ảnh đại diện.'); }} className="min-h-11 rounded-xl bg-brand-strong px-4 text-sm font-semibold text-white">Lưu ảnh đại diện</button>}
        <p role="status" className="text-sm text-brand-strong empty:hidden">{message}</p>
      </div>
    </details>
  );
}
