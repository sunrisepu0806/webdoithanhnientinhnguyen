import { useEffect, useState } from 'react';
import { Bookmark, CalendarDays, Check, Sun, Sunrise } from 'lucide-react';

const event = { name: 'Chủ nhật xanh', date: '29/11/2026', isoDate: '2026-11-29' };
const shifts = [
  { id: 'green-am', label: 'Ca sáng', Icon: Sunrise, tint: 'bg-[#105861]', time: '07:00 – 09:00', place: 'Cổng chính trường', team: 'Môi trường', deadline: '2026-11-28T18:00:00+07:00' },
  { id: 'green-pm', label: 'Ca chiều', Icon: Sun, tint: 'bg-[#394677]', time: '14:00 – 16:00', place: 'Sân nhà A', team: 'Hậu cần', deadline: '2026-11-29T10:00:00+07:00' },
];

const formatDeadline = new Intl.DateTimeFormat('vi-VN', {
  timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit',
});

export default function UpcomingShifts() {
  const [registered, setRegistered] = useState<string[]>([]);
  const [onlyMine, setOnlyMine] = useState(false);
  const [now, setNow] = useState(0);
  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div>
      <div className="my-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-ink">{onlyMine && !registered.length ? 'Ca của bạn' : event.name}</h3>
          {(!onlyMine || registered.length > 0) && <time dateTime={event.isoDate} className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-ink"><CalendarDays size={14} aria-hidden="true" />{event.date}</time>}
        </div>
        <button type="button" aria-pressed={onlyMine} onClick={() => setOnlyMine(!onlyMine)}
          className="flex min-h-11 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-muted-ink hover:bg-sky-50 aria-pressed:bg-sky-100 aria-pressed:text-brand-strong">
          <Bookmark size={15} aria-hidden="true" /> Ca đã đăng ký <span className="rounded-full bg-slate-100 px-1.5 text-ink">{registered.length}</span>
        </button>
      </div>
      {onlyMine && !registered.length ? <div className="rounded-2xl border border-dashed border-slate-300 py-7 text-center">
        <Bookmark aria-hidden="true" size={22} className="mx-auto text-brand-strong" />
        <p className="mt-2 font-semibold text-ink">Bạn chưa đăng ký ca nào</p>
        <button type="button" onClick={() => setOnlyMine(false)} className="min-h-11 text-sm font-semibold text-brand-strong underline underline-offset-4">Xem các ca sắp tới</button>
      </div> : <ul className="divide-y divide-slate-100 border-t border-slate-100">
        {shifts.filter(shift => !onlyMine || registered.includes(shift.id)).map(shift => {
          const selected = registered.includes(shift.id);
          const deadline = Date.parse(shift.deadline);
          const closed = now >= deadline;
          return (
            <li key={shift.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 py-3 last:pb-0">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className={`grid size-9 shrink-0 place-items-center rounded-xl text-white ${shift.tint}`}><shift.Icon size={19} aria-hidden="true" /></span>
                <div><h4 className="text-xs font-medium text-muted-ink">{shift.label}</h4>
                  <p className="text-sm font-bold text-ink tabular-nums sm:text-base">{shift.time}</p></div>
              </div>
              <button type="button" disabled={closed || !now} aria-label={`${closed ? 'Đã hết hạn' : selected ? 'Hủy đăng ký' : 'Đăng ký'} ${shift.label.toLowerCase()}`}
                className={`min-h-11 rounded-xl px-3 text-sm font-semibold disabled:bg-slate-100 disabled:text-slate-500 ${selected ? 'bg-slate-100 text-ink' : 'bg-sky-50 text-brand-strong hover:bg-sky-100'}`}
                onClick={() => {
                  const timestamp = Date.now();
                  setNow(timestamp);
                  if (timestamp >= deadline) return;
                  setRegistered(ids => ids.includes(shift.id) ? ids.filter(id => id !== shift.id) : [...ids, shift.id]);
                }}>
                {closed ? 'Đã hết hạn' : selected ? 'Hủy đăng ký' : 'Đăng ký ca'}
              </button>
              <div className="col-span-2 text-xs leading-relaxed text-muted-ink sm:pl-[2.875rem]">
                <p className="text-sm text-ink">{shift.place} · Mảng {shift.team}</p>
                <p>Hạn đăng ký và hủy · <time dateTime={shift.deadline}>{formatDeadline.format(deadline)}</time></p>
                {selected && <p role="status" className="flex items-center gap-1 font-semibold text-emerald-800"><Check size={14} aria-hidden="true" />Đã đăng ký</p>}
              </div>
            </li>
          );
        })}
      </ul>}
    </div>
  );
}
