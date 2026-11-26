'use client';

import { useDeferredValue, useMemo, useState } from 'react';
import { Search } from 'lucide-react';

import type { RankedRow } from '@/lib/bang-xep-hang';

const rankBadge: Record<number, string> = {
  1: 'bg-amber-400 text-amber-950',
  2: 'bg-slate-300 text-slate-800',
  3: 'bg-orange-300 text-orange-950',
};

function normalize(value: string) {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();
}

export default function RankingList({ rows, title, initialLimit }: { rows: RankedRow[]; title: string; initialLimit?: number }) {
  const [query, setQuery] = useState('');
  const [team, setTeam] = useState('');
  const [expanded, setExpanded] = useState(false);
  const deferredQuery = useDeferredValue(query);
  const teams = useMemo(() => [...new Set(rows.map(row => row.team).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'vi', { numeric: true })), [rows]);
  const visible = useMemo(() => {
    const key = normalize(deferredQuery.trim());
    return rows.filter(row => (!team || row.team === team) && (!key || normalize(row.name).includes(key)));
  }, [rows, deferredQuery, team]);
  const filtering = Boolean(deferredQuery.trim() || team);
  const shown = initialLimit && !expanded && !filtering ? visible.slice(0, initialLimit) : visible;

  return (
    <div className="mt-10 overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-sm shadow-sky-900/5">
      <div className="flex flex-col gap-3 border-b border-sky-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <h2 className="text-lg font-bold text-ink">{title} <span className="text-sm font-medium text-muted-ink">· {rows.length} thành viên</span></h2>
        <div className="flex gap-2">
          <label className="relative flex-1 sm:w-56 sm:flex-none">
            <span className="sr-only">Tìm theo tên</span>
            <Search aria-hidden="true" size={16} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-ink" />
            <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Tìm tên…"
              className="h-10 w-full rounded-full border border-sky-100 bg-sky-50/60 pr-3 pl-9 text-sm text-ink outline-none focus:border-brand-ink focus:bg-white focus:ring-4 focus:ring-sky-100" />
          </label>
          {teams.length > 1 && <>
            <label className="sr-only" htmlFor="loc-to">Lọc theo tổ</label>
            <select id="loc-to" value={team} onChange={event => setTeam(event.target.value)}
              className="h-10 rounded-full border border-sky-100 bg-sky-50/60 px-3 text-sm font-medium text-ink outline-none focus:border-brand-ink focus:ring-4 focus:ring-sky-100">
              <option value="">Tất cả tổ</option>
              {teams.map(value => <option key={value} value={value}>Tổ {value}</option>)}
            </select>
          </>}
        </div>
      </div>

      {visible.length ? <table className="w-full text-left text-sm">
        <thead className="text-xs uppercase tracking-wide text-muted-ink">
          <tr>
            <th scope="col" className="w-16 px-4 py-3 font-semibold sm:px-6">Hạng</th>
            <th scope="col" className="px-2 py-3 font-semibold">Thành viên</th>
            <th scope="col" className="hidden px-2 py-3 text-center font-semibold sm:table-cell">Hoạt động Đội</th>
            <th scope="col" className="hidden px-2 py-3 text-center font-semibold sm:table-cell">Công việc mảng</th>
            <th scope="col" className="px-4 py-3 text-right font-semibold sm:px-6">Điểm</th>
          </tr>
        </thead>
        <tbody>{shown.map(row => (
          <tr key={row.rank + row.name} className="border-t border-slate-100 transition-colors hover:bg-sky-50/50">
            <td className="px-4 py-2.5 sm:px-6">
              <span className={`grid size-8 place-items-center rounded-full text-sm font-bold tabular-nums ${rankBadge[row.rank] ?? 'bg-sky-50 text-brand-strong'}`}>{row.rank}</span>
            </td>
            <th scope="row" className="px-2 py-2.5 font-semibold text-ink">
              {row.name}
              <span className="block text-xs font-normal text-muted-ink">
                {row.team ? 'Tổ ' + row.team : 'Chưa xếp tổ'}
                <span className="sm:hidden"> · {row.teamSessions} buổi Đội · {row.departmentSessions} mảng</span>
              </span>
            </th>
            <td className="hidden px-2 text-center tabular-nums text-body-ink sm:table-cell">{row.teamSessions}</td>
            <td className="hidden px-2 text-center tabular-nums text-body-ink sm:table-cell">{row.departmentSessions}</td>
            <td className="px-4 text-right text-base font-extrabold tabular-nums text-brand-ink sm:px-6">{row.points}</td>
          </tr>
        ))}</tbody>
      </table> : <p className="px-6 py-10 text-center text-sm text-muted-ink">Không tìm thấy thành viên phù hợp.</p>}
      {shown.length < visible.length && (
        <div className="border-t border-slate-100 p-3 text-center">
          <button type="button" onClick={() => setExpanded(true)} className="min-h-11 rounded-full px-5 text-sm font-semibold text-brand-ink transition hover:bg-sky-50">
            Xem tất cả {visible.length} thành viên
          </button>
        </div>
      )}
    </div>
  );
}
