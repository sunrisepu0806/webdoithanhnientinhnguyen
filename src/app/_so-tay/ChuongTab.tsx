'use client';

import { useEffect, useState, type ReactNode } from 'react';

type Tab = { id: string; ten: string; noiDung: ReactNode };

// Một "chương" gồm nhiều tab vẽ tay. Mỗi nút tab có id riêng (vd #hochieu) nên link tới
// tab đó vẫn cuộn đúng chỗ và tự mở đúng tab. Các tab đều được giữ lại (chỉ ẩn), nên
// chuyển qua lại không mất dữ liệu đang nhập.
export default function ChuongTab({ tabs, chuDay }: { tabs: Tab[]; chuDay: string }) {
  const [dangMo, setDangMo] = useState(0);

  useEffect(() => {
    const theoLink = () => {
      const ma = decodeURIComponent(location.hash.slice(1)).replace(/-/g, '');
      const i = tabs.findIndex(t => t.id === ma);
      if (i < 0) return;
      setDangMo(i);
      requestAnimationFrame(() => document.getElementById(tabs[i].id)?.scrollIntoView({ block: 'start' }));
    };
    theoLink();
    window.addEventListener('hashchange', theoLink);
    return () => window.removeEventListener('hashchange', theoLink);
  }, [tabs]);

  return (
    <div>
      <div role="tablist" className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
        {tabs.map((t, i) => (
          <button key={t.id} id={t.id} type="button" role="tab" aria-selected={i === dangMo} aria-controls={`${t.id}-noi-dung`}
            onClick={() => { setDangMo(i); history.replaceState(null, '', '#' + t.id); }}
            className={`scroll-mt-24 rounded-xl px-4 py-2 text-base font-extrabold tracking-wide uppercase transition sm:px-5 sm:text-lg ${chuDay} ${i === dangMo
              ? '-rotate-1 bg-[#1f45b5] text-white shadow-[3px_3px_0_#dbe4f8]'
              : 'border-2 border-[#1f45b5]/30 bg-white text-[#1f45b5] hover:-translate-y-0.5 hover:border-[#1f45b5]'}`}>
            {t.ten}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.id} id={`${t.id}-noi-dung`} role="tabpanel" aria-labelledby={t.id} hidden={i !== dangMo} className="mt-8 animate-[rise_.45s_ease-out]">
          {t.noiDung}
        </div>
      ))}
    </div>
  );
}
