'use client';

import { useRef, useState, type FormEvent } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CalendarCheck, CalendarDays, Download, FileSpreadsheet, Hash, History, Layers, QrCode, Star, Users } from 'lucide-react';
import { getDeptLinksList } from '@/data/groupLinks';

export interface MemberItem {
  id?: string;
  studentId: string;
  fullName: string;
  major: string;
  groupSessions?: number;
  departmentSessions?: number;
  totalSessions?: number;
  totalPoints?: number;
  group?: string;
  department?: string;
  records?: {date:string;shift:string;name:string;type:string;units:number;points:number}[];
  createdAt?: string;
}

function AttendanceSummary({ member }: { member: MemberItem }) {
  const sessions = member.totalSessions ?? (
    typeof member.groupSessions === 'number' && typeof member.departmentSessions === 'number'
      ? member.groupSessions + member.departmentSessions
      : undefined
  );
  const metrics = [
    { label: 'Tổng điểm', value: member.totalPoints, unit: 'điểm', Icon: Star, tone: 'bg-gradient-to-br from-brand-strong to-sky-500 text-white shadow-lg shadow-sky-700/20' },
    { label: 'Tổng số buổi', value: sessions, unit: 'buổi', Icon: CalendarCheck, tone: 'bg-gradient-to-br from-sky-600 to-sky-400 text-white shadow-lg shadow-sky-600/15' },
    { label: 'Hoạt động Đội', value: member.groupSessions, unit: 'buổi', Icon: Users, tone: 'border border-sky-100 bg-sky-50 text-brand-strong' },
    { label: 'Công việc mảng', value: member.departmentSessions, unit: 'buổi', Icon: Layers, tone: 'border border-violet-100 bg-violet-50 text-violet-800' },
  ];
  return (
    <section aria-labelledby="attendance-title">
      <h3 id="attendance-title" className="sr-only">Kết quả tham gia</h3>
      <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {metrics.map(({ label, value, unit, Icon, tone }, index) => (
          <div key={label} style={{ animationDelay: index * 60 + 'ms' }} className={`relative overflow-hidden rounded-2xl p-4 motion-safe:animate-[rise_.45s_ease-out_both] ${tone}`}>
            <Icon aria-hidden="true" size={44} className="absolute -right-2 -bottom-2 opacity-15" />
            <dt className="text-xs font-semibold opacity-90">{label}</dt>
            <dd className="mt-1.5">
              {value != null && Number.isFinite(Number(value)) && String(value).trim() !== '' ? (
                <><strong className="text-3xl font-extrabold tabular-nums">{Number(value)}</strong> <span className="text-xs font-medium opacity-80">{unit}</span></>
              ) : <span className="text-sm">Chưa cập nhật</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

type ActivityRecord = NonNullable<MemberItem['records']>[number];

function groupByMonth(records: ActivityRecord[]) {
  const groups: { label: string; items: ActivityRecord[] }[] = [];
  for (const record of records.slice().reverse()) {
    const label = record.date ? 'Tháng ' + Number(record.date.slice(5, 7)) + '/' + record.date.slice(0, 4) : 'Chưa ghi ngày';
    const last = groups[groups.length - 1];
    if (last?.label === label) last.items.push(record);
    else groups.push({ label, items: [record] });
  }
  return groups;
}

function formatCreatedAt(createdAt: unknown): string {
  if (!createdAt) return 'Chưa cập nhật';

  if (createdAt && typeof createdAt === 'object' && 'seconds' in createdAt && typeof createdAt.seconds === 'number') {
    const date = new Date(createdAt.seconds * 1000);
    return date.toLocaleDateString('vi-VN');
  }

  if (typeof createdAt === 'string') {
    const date = new Date(createdAt);
    if (!isNaN(date.getTime())) {
      return date.toLocaleDateString('vi-VN');
    }
    return createdAt;
  }

  return 'Chưa cập nhật';
}

export default function TraCuuThanhVien() {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [searchedMember, setSearchedMember] = useState<MemberItem | null>(null);
  const [submittedId, setSubmittedId] = useState('');
  const [lookupFailed, setLookupFailed] = useState(false);
  const [isSearched, setIsSearched] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const qrSearchRef = useRef<SVGSVGElement | null>(null);

  // Tra cứu theo MSSV
  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    const rawKey = searchKeyword.trim();
    if (!rawKey) return;

    setSubmittedId(rawKey);
    setLookupFailed(false);
    setSearchLoading(true);
    setIsSearched(true);

    try {
      const response = await fetch('/api/tra-cuu?mssv=' + encodeURIComponent(rawKey));
      if (!response.ok) throw new Error('Lookup failed');
      const { member, records } = await response.json();
      setSearchedMember(member ? { ...member, records, createdAt: formatCreatedAt(member.createdAt) } : null);
    } catch (err) {
      setLookupFailed(true);
      console.error("Lỗi tra cứu:", err);
      setSearchedMember(null);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleDownloadQR = (element: SVGSVGElement | null, fileName: string) => {
    if (!element) return;
    const svgData = new XMLSerializer().serializeToString(element);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width + 40;
      canvas.height = img.height + 40;
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 20, 20);
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = `QR-${fileName}.png`;
        downloadLink.href = pngFile;
        downloadLink.click();
      }
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  const deptList = searchedMember ? getDeptLinksList(searchedMember.department) : [];

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8">
      {/* Form Tra Cứu */}
      <form role="search" aria-label="Tra cứu thành viên theo mã số sinh viên" onSubmit={handleSearch} className="max-w-xl mx-auto bg-white rounded-full p-1.5 sm:p-2 border border-sky-200 shadow-md shadow-sky-900/5 flex items-center gap-2 transition-all focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-100">
        <div className="relative min-w-0 flex-1 flex items-center pl-2 sm:pl-4">
          <svg className="w-5 h-5 text-muted-ink shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <input
            type="text"
            required
            autoComplete="off" spellCheck={false}
            aria-label="Mã số sinh viên" placeholder="Nhập mã số sinh viên"
            className="w-full min-w-0 pl-2 pr-1 py-2 bg-transparent focus:outline-none text-base font-medium text-ink placeholder:text-muted-ink"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
        </div>
        <button
          type="submit"
          disabled={searchLoading} aria-label={searchLoading ? "Đang tra cứu" : "Tra cứu"}
          className="px-4 sm:px-6 min-h-11 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-full text-sm transition-all active:scale-95 flex items-center justify-center shrink-0 disabled:opacity-70 disabled:active:scale-100 sm:min-w-[110px]"
        >
          {searchLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Tra cứu'}
        </button>
      </form>

      {!isSearched && (
        <ul className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-3">
          {[
            { Icon: Star, title: 'Điểm & số buổi', text: 'Tổng hợp theo hoạt động Đội và công việc mảng.' },
            { Icon: History, title: 'Lịch sử chi tiết', text: 'Từng lượt tham gia, xếp theo tháng.' },
            { Icon: FileSpreadsheet, title: 'Báo cáo & mã QR', text: 'Tải file Excel và mã QR định danh.' },
          ].map(({ Icon, title, text }, index) => (
            <li key={title} style={{ animationDelay: 100 + index * 70 + 'ms' }} className="flex gap-3 rounded-2xl border border-white bg-white/70 p-4 shadow-sm shadow-sky-900/5 backdrop-blur motion-safe:animate-[rise_.5s_ease-out_both]">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-100 text-brand-strong"><Icon aria-hidden="true" size={18} /></span>
              <span><span className="block text-sm font-bold text-ink">{title}</span><span className="mt-0.5 block text-xs leading-5 text-muted-ink">{text}</span></span>
            </li>
          ))}
        </ul>
      )}

      {/* CHỈ XUẤT HIỆN KHI ĐÃ BẤM TRA CỨU */}
      {searchLoading && <p role="status" className="text-center text-sm text-muted-ink">Đang tìm thông tin thành viên…</p>}
      {isSearched && !searchLoading && (
        <div className="animate-in fade-in duration-200">
          {searchedMember ? (
            <article className="overflow-hidden rounded-[2rem] border border-sky-100 bg-white shadow-xl shadow-sky-900/5 motion-safe:animate-[rise_.4s_ease-out_both]">
              <header className="relative overflow-hidden bg-[linear-gradient(135deg,#155baa,#126dc8_55%,#38a0f5)] px-5 pt-6 pb-7 text-white sm:px-8 sm:pt-8">
                <span aria-hidden="true" className="absolute -top-20 -right-16 size-64 rounded-full bg-white/10" />
                <span aria-hidden="true" className="absolute -bottom-24 left-1/3 size-56 rounded-full bg-sky-300/20" />
                <div className="relative flex items-center gap-4 sm:gap-5">
                  <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-2xl bg-white/95 text-2xl font-black text-brand-strong shadow-lg sm:size-20 sm:text-3xl">
                    {searchedMember.fullName.trim().split(/\s+/).pop()?.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wide text-sky-100">Thành viên Đội TNTN QNU</p>
                    <h2 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight break-words sm:text-3xl">{searchedMember.fullName}</h2>
                    <p className="mt-1 text-sm text-sky-100">{searchedMember.major || 'Chưa cập nhật ngành học'}</p>
                  </div>
                </div>
                <ul className="relative mt-5 flex flex-wrap gap-2 text-xs font-semibold">
                  <li className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 ring-1 ring-white/25"><Hash aria-hidden="true" size={13} /> {searchedMember.studentId}</li>
                  <li className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 ring-1 ring-white/25"><Users aria-hidden="true" size={13} /> {searchedMember.group ? 'Tổ ' + searchedMember.group : 'Chưa xếp tổ'}</li>
                  <li className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 ring-1 ring-white/25"><CalendarDays aria-hidden="true" size={13} /> Tham gia {searchedMember.createdAt || 'chưa cập nhật'}</li>
                </ul>
              </header>

              <div className="grid gap-6 p-4 sm:p-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-8">
                  <AttendanceSummary member={searchedMember} />

                  <section aria-labelledby="mang-chuyen-mon">
                    <h3 id="mang-chuyen-mon" className="mb-2.5 text-sm font-bold text-ink">Mảng chuyên môn</h3>
                    <div className="flex flex-wrap gap-2">
                      {deptList.length > 0 ? deptList.map((item, idx) => (
                        <span key={idx} className="rounded-full border border-violet-100 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-800">{item.name}</span>
                      )) : <span className="text-sm text-muted-ink">{searchedMember.department || 'Chưa cập nhật mảng'}</span>}
                    </div>
                  </section>

                  <section aria-labelledby="lich-su">
                    <h3 id="lich-su" className="flex items-center gap-2 text-sm font-bold text-ink">
                      <History aria-hidden="true" size={16} className="text-brand-ink" /> Lịch sử tham gia
                      <span className="rounded-full bg-sky-50 px-2 py-0.5 text-xs font-semibold text-brand-strong">{searchedMember.records?.length ?? 0} lượt</span>
                    </h3>
                    {searchedMember.records?.length ? groupByMonth(searchedMember.records).map(group => (
                      <div key={group.label} className="mt-4">
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-ink">{group.label}</p>
                        <ol className="relative space-y-3 border-l-2 border-sky-100 pl-5">
                          {group.items.map((row, index) => (
                            <li key={index} className="relative">
                              <span aria-hidden="true" className={`absolute top-3 -left-[27px] size-3 rounded-full ring-4 ring-white ${row.type === 'Công việc mảng' ? 'bg-violet-400' : 'bg-sky-500'}`} />
                              <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 transition hover:border-sky-100 hover:shadow-sm">
                                <div className="flex items-start justify-between gap-3">
                                  <strong className="text-sm leading-snug break-words text-ink">{row.name}</strong>
                                  <span className="shrink-0 rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-bold tabular-nums text-brand-strong">+{row.points}</span>
                                </div>
                                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-ink">
                                  <span className={`rounded-full px-2 font-semibold ${row.type === 'Công việc mảng' ? 'bg-violet-50 text-violet-800' : 'bg-sky-50 text-brand-strong'}`}>{row.type}</span>
                                  <span>{row.date ? <time dateTime={row.date}>{row.date.split('-').reverse().join('/')}</time> : 'Chưa ghi ngày'}{row.shift && ` · ${row.shift}`} · {row.units} buổi</span>
                                </div>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )) : <p className="mt-3 rounded-2xl border border-dashed border-sky-200 px-4 py-6 text-center text-sm text-muted-ink">Chưa có lượt điểm danh được ghi nhận.</p>}
                  </section>
                </div>

                <aside className="lg:col-span-4">
                  <div className="space-y-3 lg:sticky lg:top-24">
                    <div className="flex flex-col items-center gap-3 rounded-3xl border border-sky-100 bg-gradient-to-b from-sky-50 to-white p-5 text-center">
                      <p className="flex items-center gap-1.5 text-sm font-bold text-ink"><QrCode aria-hidden="true" size={16} className="text-brand-ink" /> Mã QR định danh</p>
                      <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-sky-100">
                        <QRCodeSVG ref={qrSearchRef} value={searchedMember.studentId} size={150} level="H" includeMargin={false} />
                      </div>
                      <p className="max-w-[200px] text-xs leading-5 text-muted-ink">Xuất trình mã này khi điểm danh hoạt động.</p>
                      <button type="button" onClick={() => handleDownloadQR(qrSearchRef.current, searchedMember.studentId)}
                        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-white transition hover:bg-slate-800">
                        <Download aria-hidden="true" size={16} /> Tải mã QR
                      </button>
                    </div>
                    <a href={`/api/tra-cuu?mssv=${encodeURIComponent(searchedMember.studentId)}&format=xlsx`} download
                      className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2">
                      <FileSpreadsheet aria-hidden="true" size={17} /> Xuất báo cáo Excel
                    </a>
                  </div>
                </aside>
              </div>
            </article>
          ) : (
            <div className="mx-auto max-w-xl rounded-3xl border border-rose-100 bg-white p-8 text-center shadow-sm motion-safe:animate-[rise_.4s_ease-out_both]">
              <div className="mx-auto mb-3 grid size-12 place-items-center rounded-full bg-rose-50 text-xl font-bold text-rose-500">!</div>
              <h3 className="font-bold text-ink text-base mb-1">{lookupFailed ? "Chưa thể tra cứu" : "Không tìm thấy kết quả"}</h3>
              <p className="text-sm text-muted-ink">
                {lookupFailed ? "Vui lòng thử lại sau ít phút." : <>Không tìm thấy thành viên có mã <strong>{submittedId}</strong>. Bạn kiểm tra lại mã số sinh viên nhé.</>}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
