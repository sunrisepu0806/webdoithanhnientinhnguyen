'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

// Menu cho màn hình nhỏ: bấm mục nào thì tự đóng và cuộn tới phần đó.
export default function MenuDiDong({ muc, chuDay }: { muc: string[][]; chuDay: string }) {
  const [mo, setMo] = useState(false);

  useEffect(() => {
    if (!mo) return;
    const dong = (e: KeyboardEvent) => { if (e.key === 'Escape') setMo(false); };
    window.addEventListener('keydown', dong);
    return () => window.removeEventListener('keydown', dong);
  }, [mo]);

  return (
    <div className="xl:hidden">
      <button type="button" onClick={() => setMo(m => !m)} aria-expanded={mo} aria-controls="menu-so-tay" aria-label={mo ? 'Đóng menu' : 'Mở menu'}
        className="grid size-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/25 transition hover:bg-white/20 sm:size-10">
        {mo ? <X size={22} /> : <Menu size={22} />}
      </button>
      <AnimatePresence>
        {mo && (
          <motion.nav id="menu-so-tay" aria-label="Điều hướng" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            className="absolute inset-x-3 top-[4.5rem] rounded-3xl bg-white p-3 shadow-2xl ring-2 ring-[#1f45b5]">
            <ul>
              {muc.map(([id, ten], i) => (
                <motion.li key={id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0, transition: { delay: i * 0.04 } }}>
                  <a href={id.startsWith('/') ? id : '#' + id} onClick={() => setMo(false)}
                    className={`block rounded-2xl px-4 py-3 text-xl font-bold text-[#1f45b5] transition hover:bg-[#dbe4f8] ${chuDay}`}>{ten}</a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
