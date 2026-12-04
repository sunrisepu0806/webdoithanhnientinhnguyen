'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Bell, Pin, RefreshCw } from 'lucide-react';

type ThongBao = { id: string; tieuDe: string; noiDung: string; loai: 'hoat-dong' | 'quy' | 'chung'; ghim: boolean; luc: string; nguon: string };
const LOAI = { 'hoat-dong': 'Hoạt động', quy: 'Quỹ', chung: 'Chung' } as const;
const luc = (s: string) => {
  // Giờ Việt Nam, dạng 13:58 · 04/12
  const d = new Date(new Date(s).getTime() + 7 * 3600_000), hai = (n: number) => String(n).padStart(2, '0');
  return `${hai(d.getUTCHours())}:${hai(d.getUTCMinutes())} · ${hai(d.getUTCDate())}/${hai(d.getUTCMonth() + 1)}`;
};

// Đánh dấu đã đọc lưu trên máy, theo từng mã sinh viên
const khoa = (mssv: string) => `tntn-da-doc-${mssv}`;
function docDaDoc(mssv: string): string[] {
  try { const v = JSON.parse(localStorage.getItem(khoa(mssv)) || '[]'); return Array.isArray(v) ? v.filter(x => typeof x === 'string') : []; } catch { return []; }
}

type KetQua = ThongBao[] | string | 'het';
async function layThongBao(): Promise<KetQua> {
  try {
    const kq = await fetch('/api/thanh-vien/thong-bao', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}', cache: 'no-store' });
    const du = await kq.json().catch(() => ({}));
    if (kq.status === 401) return 'het';
    if (!kq.ok) return du.loi || 'Chưa tải được thông báo.';
    return Array.isArray(du.thongBao) ? du.thongBao : [];
  } catch { return 'Chưa tải được thông báo. Bạn kiểm tra mạng rồi bấm Tải lại nhé.'; }
}

export default function ThongBaoThanhVien({ mssv, kieu, hetPhien }: { mssv: string; kieu: string; hetPhien: () => void }) {
  const [ds, setDs] = useState<ThongBao[] | null>(null);
  const [loi, setLoi] = useState('');
  // Khu này chỉ hiện trên trình duyệt sau khi đăng nhập, nên đọc ngay được bộ nhớ máy
  const [daDoc, setDaDoc] = useState<string[]>(() => docDaDoc(mssv));
  const [moRong, setMoRong] = useState(false);
  const het = useRef(hetPhien);
  useEffect(() => { het.current = hetPhien; });

  const apDung = useCallback((kq: KetQua) => {
    if (kq === 'het') return het.current();
    if (typeof kq === 'string') return setLoi(kq);
    setLoi(''); setDs(kq);
  }, []);
  useEffect(() => {
    let con = true;
    void layThongBao().then(kq => { if (con) apDung(kq); });
    return () => { con = false; };
  }, [apDung]);
  const tai = () => { setLoi(''); void layThongBao().then(apDung); };

  function danhDau(ids: string[]) {
    // Chỉ giữ mã của thông báo còn hiện, để danh sách không phình mãi
    const moi = [...new Set([...daDoc, ...ids])].filter(id => ds?.some(t => t.id === id));
    setDaDoc(moi);
    try { localStorage.setItem(khoa(mssv), JSON.stringify(moi)); } catch { /* máy chặn lưu thì thôi */ }
  }

  const chuaDoc = ds?.filter(t => !daDoc.includes(t.id)) ?? [];
  const hien = moRong ? ds ?? [] : chuaDoc;

  return (
    <section aria-labelledby="thong-bao" className="mt-5 rounded-2xl border-2 border-[#c9d6f5] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="thong-bao" className={`flex items-center gap-2 ${kieu}`}><Bell aria-hidden="true" size={22} /> Thông báo{chuaDoc.length > 0 && ` (${chuaDoc.length} mới)`}</h3>
        <div className="flex flex-wrap gap-x-4">
          {chuaDoc.length > 1 && <button type="button" onClick={() => danhDau(chuaDoc.map(t => t.id))} className="min-h-11 text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline">Đọc hết</button>}
          <button type="button" onClick={tai} aria-label="Tải lại thông báo" className="inline-flex min-h-11 items-center gap-1 text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline"><RefreshCw aria-hidden="true" size={16} /> Tải lại</button>
        </div>
      </div>
      <div role="status">
        {loi && <p className="mt-2 text-base leading-7 text-red-700">{loi}</p>}
        {!ds && !loi && <p className="mt-2 text-base leading-7 text-slate-700">Đang tải thông báo…</p>}
        {ds && !ds.length && <p className="mt-2 text-base leading-7 text-slate-700">Chưa có thông báo nào.</p>}
        {ds && ds.length > 0 && !hien.length && <p className="mt-2 text-base leading-7 text-slate-700">Bạn đã đọc hết thông báo.</p>}
      </div>
      <ul className="divide-y divide-[#dbe4f8]">
        {hien.map(t => {
          const moi = !daDoc.includes(t.id);
          return (
            <li key={t.id} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 py-3 last:pb-0">
              <div className="min-w-0 flex-1 basis-60 text-base leading-6">
                <p className="flex flex-wrap items-center gap-x-2 text-sm text-slate-600">
                  {t.ghim && <span className="inline-flex items-center gap-1 font-semibold text-[#b45309]"><Pin aria-hidden="true" size={14} /> Ghim</span>}
                  <span>{t.nguon} · {LOAI[t.loai] ?? 'Chung'} · {luc(t.luc)}</span>
                </p>
                <p className={`mt-0.5 break-words ${moi ? 'font-bold text-slate-900' : 'font-semibold text-slate-700'}`}>{t.tieuDe}</p>
                <p className="break-words whitespace-pre-line text-slate-700">{t.noiDung}</p>
              </div>
              {moi && <button type="button" onClick={() => danhDau([t.id])} aria-label={`Đánh dấu đã đọc: ${t.tieuDe}`} className="min-h-11 text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline">Đã đọc</button>}
            </li>
          );
        })}
      </ul>
      {ds && ds.length > chuaDoc.length && (
        <button type="button" onClick={() => setMoRong(m => !m)} aria-expanded={moRong} className="mt-2 min-h-11 text-base font-semibold text-[#1f45b5] underline-offset-4 hover:underline">
          {moRong ? 'Chỉ xem thông báo mới' : `Xem cả thông báo đã đọc (${ds.length - chuaDoc.length})`}
        </button>
      )}
    </section>
  );
}
