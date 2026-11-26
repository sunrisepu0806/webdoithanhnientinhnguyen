'use client';

import { useState } from 'react';
import { Camera, Mic, Music, Package, Palette, PenLine, Wrench } from 'lucide-react';
import { FANPAGE, cacBan } from '../../_trang-chu/noi-dung';

const iconMang: Record<string, typeof Camera> = { 'Chụp ảnh': Camera, Content: PenLine, 'Kỹ thuật': Wrench, 'Thiết kế': Palette, 'Hậu cần': Package, 'MC & hoạt náo': Mic, 'Văn nghệ': Music };

export default function TheCacBan({ tieuDeClass = '', xanh = false }: { tieuDeClass?: string; xanh?: boolean }) {
  const [chon, setChon] = useState(0);
  const ban = cacBan[chon];

  return (
    <div>
      <div role="tablist" aria-label="Các ban của Đội" className="inline-flex overflow-hidden rounded-t-2xl">
        {cacBan.map((b, i) => (
          <button key={b.ten} role="tab" aria-selected={i === chon} onClick={() => setChon(i)}
            className={`${tieuDeClass} px-6 py-3 text-sm font-semibold transition ${i === chon ? 'bg-white text-slate-900' : (xanh ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white hover:from-sky-600 hover:to-blue-700' : 'bg-gradient-to-r from-violet-400 to-indigo-400 text-white hover:from-violet-500 hover:to-indigo-500')}`}>
            {b.ten}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="rounded-tr-3xl rounded-b-3xl bg-white p-6 shadow-[0_20px_60px_-20px_rgba(76,81,191,0.25)] sm:p-8">
        <p className="text-sm text-slate-500">{ban.khauHieu} {ban.moTa}</p>
        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center">
          <ul className="grid flex-1 grid-cols-2 gap-y-5 sm:flex sm:divide-x sm:divide-slate-200">
            {ban.mang.map(m => {
              const Icon = iconMang[m.ten];
              return (
                <li key={m.ten} className="flex items-center gap-3 sm:flex-1 sm:px-5 sm:first:pl-0">
                  <Icon aria-hidden="true" size={26} strokeWidth={1.6} className={`shrink-0 ${xanh ? "text-blue-600" : "text-slate-800"}`} />
                  <span className="text-sm leading-tight">
                    <span className="block text-xs text-slate-400">Mảng</span>
                    <span className={`font-semibold text-slate-800 ${tieuDeClass}`}>{m.ten}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <a href={FANPAGE} target="_blank" rel="noopener noreferrer"
            className={`inline-flex min-h-11 shrink-0 items-center justify-center self-start rounded-full bg-gradient-to-r px-7 text-sm font-semibold text-white transition hover:-translate-y-0.5 lg:self-auto ${xanh ? "from-sky-500 to-blue-600 shadow-[0_10px_24px_-8px_rgba(37,99,235,0.7)]" : "from-amber-300 to-amber-400 shadow-[0_10px_24px_-8px_rgba(245,158,11,0.8)]"}`}>
            Tìm hiểu thêm
          </a>
        </div>
      </div>
    </div>
  );
}
