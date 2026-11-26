import { useRef, useState } from 'react';
import { BadgeCheck, CalendarCheck, CalendarDays, ChevronDown, CircleHelp, Clock, GraduationCap, HandHeart, History, IdCard, Leaf, Megaphone, Palette, Search, Send, Shirt, SlidersHorizontal, Wallet, X } from 'lucide-react';
import UpcomingShifts from './UpcomingShifts';
import MemberCardPreview from '@/app/components/MemberCardPreview';
import type { CardMember } from '@/lib/member-card';
import type { MemberReceipts, ReceiptItem } from '@/lib/member-receipts';

export const sampleCheckin = { code: 'QNU-DEMO-2111-AM', name: 'Ca điểm danh thử', date: '21/11/2026', shift: 'Sáng', category: 'team', points: 2, attended: false, Icon: CalendarCheck, tint: 'bg-sky-100 text-sky-800' };
const pastActivities = [
  sampleCheckin,
  { name: 'Chủ nhật xanh', date: '15/11/2026', shift: 'Sáng', category: 'team', points: 2, attended: true, Icon: Leaf, tint: 'bg-emerald-100 text-emerald-800' },
  { name: 'Hỗ trợ sân trường', date: '14/11/2026', shift: 'Sáng', category: 'team', points: 0, attended: false, Icon: HandHeart, tint: 'bg-rose-100 text-rose-700' },
  { name: 'Chuẩn bị nội dung truyền thông', date: '08/11/2026', shift: 'Chiều', category: 'group', points: 1, attended: true, Icon: Megaphone, tint: 'bg-amber-100 text-amber-800' },
  { name: 'Hỗ trợ ngày hội sinh viên', date: '01/11/2026', shift: 'Chiều', category: 'team', points: 2, attended: true, Icon: GraduationCap, tint: 'bg-sky-100 text-sky-800' },
  { name: 'Thiết kế poster tuyển thành viên', date: '25/10/2026', shift: 'Sáng', category: 'group', points: 1, attended: true, Icon: Palette, tint: 'bg-violet-100 text-violet-800' },
];
const pastTeamActivities = pastActivities.filter(activity => activity.category === 'team');
export const activities = {
  team: pastTeamActivities.filter(activity => activity.attended),
  group: pastActivities.filter(activity => activity.attended && activity.category === 'group'),
};

export const memberItems = [
  { id: 'shirt', name: 'Áo Đội', description: 'Size M', Icon: Shirt },
  { id: 'card', name: 'Thẻ Đội', description: 'Thẻ thành viên', Icon: IdCard },
] as const;

const reportStyles = {
  'Đang kiểm tra': { Icon: Clock, card: 'bg-[#fff0d4] text-[#62350e]', badge: 'bg-[#854508]' },
  'Đã xử lý': { Icon: BadgeCheck, card: 'bg-[#daf4e6] text-[#124a38]', badge: 'bg-[#176549]' },
  'Đã gửi': { Icon: Send, card: 'bg-[#dfedff] text-[#163e68]', badge: 'bg-[#245991]' },
};
type MissingReport = { activity: string; status: keyof typeof reportStyles; feedback: string };

const activityTabs = [
  { id: 'upcoming', label: 'Sắp tới', Icon: CalendarDays },
  { id: 'attended', label: 'Đã tham gia', Icon: History },
  { id: 'past', label: 'Các hoạt động đã diễn ra', Icon: CalendarCheck },
] as const;

function searchText(value: string) {
  return value.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd');
}

export default function MemberDetails({ section, card, receipts, onConfirmReceipt, checkedIn }: {
  section: string; card: CardMember; receipts: MemberReceipts; onConfirmReceipt: (item: ReceiptItem) => Promise<void>;
  checkedIn: boolean;
}) {
  const receiptDialog = useRef<HTMLDialogElement>(null);
  const [receiptItem, setReceiptItem] = useState<(typeof memberItems)[number]>(memberItems[0]);
  const [savingReceipt, setSavingReceipt] = useState(false);
  const [receiptError, setReceiptError] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [activityTab, setActivityTab] = useState<(typeof activityTabs)[number]['id']>('upcoming');
  const [category, setCategory] = useState<keyof typeof activities>('team');
  const [month, setMonth] = useState('all');
  const [query, setQuery] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [reportsOpen, setReportsOpen] = useState(false);
  const reportDialog = useRef<HTMLDialogElement>(null);
  const [reportActivity, setReportActivity] = useState('');
  const [reportNotice, setReportNotice] = useState('');
  function openReport(activity = '') {
    setReportNotice('');
    setReportActivity(activity);
    reportDialog.current?.showModal();
  }
  const [missingReports, setMissingReports] = useState<MissingReport[]>([
    { activity: 'Hỗ trợ sân trường · 14/11', status: 'Đang kiểm tra', feedback: 'Phụ trách đang đối chiếu danh sách ca sáng.' },
    { activity: 'Chủ nhật xanh · 15/11', status: 'Đã xử lý', feedback: 'Đã bổ sung lượt tham gia vào lịch sử.' },
  ]);
  const keyword = searchText(query);
  const history = checkedIn && category === 'team' ? [sampleCheckin, ...activities.team] : activities[category];
  const records = history.filter(record =>
    (month === 'all' || record.date.slice(3, 5) === month) && searchText(record.name).includes(keyword)
  );

  return (
    <div hidden={section !== '#hoat-dong' && section !== '#ao-the-quy'}>
      <section hidden={section !== '#hoat-dong'} aria-label="Hoạt động của bạn" className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
        <div className="grid grid-cols-3 gap-1 rounded-2xl bg-sky-50 p-1" role="group" aria-label="Lịch hoạt động">
          {activityTabs.map(({ id, label, Icon }) => (
            <button key={id} type="button" aria-label={label} aria-pressed={activityTab === id} onClick={() => setActivityTab(id)}
              className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-1 text-xs font-semibold text-muted-ink hover:text-brand-strong aria-pressed:bg-white aria-pressed:text-brand-strong aria-pressed:shadow-sm sm:text-sm"><Icon size={16} aria-hidden="true" className="hidden shrink-0 sm:block" />
              {id === 'past' ? <><span className="sm:hidden">Đã diễn ra</span><span className="hidden sm:inline">{label}</span></> : label}</button>
          ))}
        </div>
        <div hidden={activityTab !== 'upcoming'}><UpcomingShifts /></div>
        <div hidden={activityTab !== 'attended'}>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-2">
          <div role="group" aria-label="Loại hoạt động" className="flex items-center gap-1">
            {([{ id: 'team', label: 'Hoạt động Đội' }, { id: 'group', label: 'Công việc mảng' }] as const).map(option => (
              <button key={option.id} type="button" aria-pressed={category === option.id} onClick={() => setCategory(option.id)}
                className={`min-h-11 rounded-xl px-2 text-xs font-semibold sm:px-3 sm:text-sm ${category === option.id ? 'bg-emerald-50 text-emerald-800' : 'text-muted-ink hover:bg-slate-50'}`}>
                {option.label}
              </button>
            ))}
          </div>
          <button type="button" aria-expanded={filtersOpen} aria-controls="activity-filters" onClick={() => setFiltersOpen(!filtersOpen)}
            className="inline-flex min-h-11 items-center gap-1 rounded-xl px-2 text-xs font-semibold text-brand-strong hover:bg-sky-50">
            <SlidersHorizontal size={15} aria-hidden="true" /> Bộ lọc{(query.trim() || month !== 'all') && <span className="rounded-full bg-sky-100 px-1.5">{Number(Boolean(query.trim())) + Number(month !== 'all')}</span>}
          </button>
        </div>
        <div id="activity-filters" hidden={!filtersOpen}>
          <div className="mt-2 grid gap-2 sm:grid-cols-[auto_1fr]">
          <select aria-label="Lọc theo tháng" value={month} onChange={event => setMonth(event.target.value)}
            className="min-h-11 rounded-xl border border-emerald-200 bg-white px-3 text-sm text-ink">
            <option value="all">Tất cả các tháng</option>
            <option value="11">Tháng 11/2026</option>
            <option value="10">Tháng 10/2026</option>
          </select>
        <div className="relative"><Search size={17} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-emerald-700" />
          <input type="search" aria-label="Tìm hoạt động" placeholder="Tìm theo tên hoạt động…" value={query}
            onChange={event => setQuery(event.target.value)} className="min-h-11 w-full rounded-xl border border-emerald-200 bg-white pr-3 pl-10 text-base text-ink" />
        </div>
          </div>
        </div>
        <p role="status" className="mt-2 text-xs font-semibold text-emerald-800">{records.length} buổi · {records.reduce((sum, record) => sum + record.points, 0)} điểm</p>
        <ul className="mt-2 space-y-2">
          {records.map(record => (
            <li key={record.name} className="flex items-center gap-2.5 rounded-2xl bg-[#155440] px-3 py-2 text-white sm:gap-3 sm:px-4">
              <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-xl bg-white/10 text-emerald-100"><record.Icon size={18} /></span>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                <h3 className="text-sm leading-snug font-bold wrap-anywhere">{record.name}</h3>
                <p className="text-xs leading-snug text-emerald-100 sm:shrink-0">{record.date} · Ca {record.shift.toLowerCase()}</p>
              </div>
              <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-950">+{record.points} điểm</span>
            </li>
          ))}
        </ul>
        {records.length === 0 && <p className="py-3 text-sm text-muted-ink">Không tìm thấy hoạt động phù hợp.</p>}
        </div>
        <div hidden={activityTab !== 'past'} className="mt-4">
          <ul aria-label="Các hoạt động Đội đã diễn ra" className="divide-y divide-slate-100">
            {pastTeamActivities.map(({ Icon, tint, ...activity }) => (
              <li key={activity.name} className="flex items-center justify-between gap-2 py-2">
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${tint}`}><Icon size={22} aria-hidden="true" /></span>
                  <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-ink">{activity.name}</h3>
                  <p className="mt-0.5 text-xs text-muted-ink">{activity.date} · Ca {activity.shift.toLowerCase()}</p>
                  </div>
                </div>
                <button type="button" aria-haspopup="dialog" onClick={() => openReport(`${activity.name} · ${activity.date} · Ca ${activity.shift.toLowerCase()}`)}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-2 text-xs font-semibold text-brand-strong hover:bg-sky-50">
                  <CircleHelp size={15} aria-hidden="true" /><span>Báo thiếu<span className="sr-only sm:not-sr-only"> điểm danh</span></span><span className="sr-only"> cho {activity.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <p role="status" className="mt-2 text-sm text-emerald-800 empty:hidden">{reportNotice}</p>
        </div>
        <div hidden={activityTab !== 'attended'}>
        <div className="mt-3 flex items-center gap-1 border-t border-slate-100 pt-1">
          <h3><button type="button" aria-expanded={reportsOpen} aria-controls="activity-reports" onClick={() => setReportsOpen(!reportsOpen)}
            className="flex min-h-11 items-center gap-2 rounded-xl text-sm font-semibold text-ink">Theo dõi báo cáo
            <span className="rounded-full bg-slate-100 px-2 text-xs">{missingReports.length}</span>
            <ChevronDown size={15} aria-hidden="true" className={reportsOpen ? 'rotate-180' : ''} />
          </button></h3>
          <button type="button" aria-label="Báo thiếu điểm danh" title="Báo thiếu điểm danh" aria-haspopup="dialog"
            onClick={() => openReport()}
            className="group grid size-11 place-items-center rounded-full text-emerald-800">
            <span className="grid size-8 place-items-center rounded-full bg-emerald-50 group-hover:bg-emerald-100"><CircleHelp size={19} aria-hidden="true" /></span>
          </button>
        </div>
        </div>
        <dialog ref={reportDialog} aria-labelledby="missing-title" className="fixed inset-0 m-auto w-[min(92vw,24rem)] rounded-3xl bg-white p-5 text-ink shadow-xl backdrop:bg-slate-950/50">
          <div className="flex items-center justify-between gap-2">
            <h3 id="missing-title" className="text-xl font-bold">Báo thiếu điểm danh</h3>
            <button type="button" aria-label="Đóng" onClick={() => reportDialog.current?.close()} className="grid size-11 place-items-center rounded-full hover:bg-slate-100"><X size={18} aria-hidden="true" /></button>
          </div>
          <form className="mt-3" onSubmit={event => {
            event.preventDefault();
            const form = event.currentTarget;
            const activity = String(new FormData(form).get('activity') ?? '').trim();
            if (!activity) return;
            setMissingReports(previous => [{ activity, status: 'Đã gửi', feedback: 'Chờ phụ trách tiếp nhận.' }, ...previous]);
            setReportsOpen(true);
            if (activityTab === 'past') setReportNotice('Đã gửi báo cáo mẫu cho ' + activity + '.');
            form.reset();
            reportDialog.current?.close();
          }}>
            <label htmlFor="missing-activity" className="text-sm text-ink">Tên hoạt động và ngày tham gia</label>
            <input id="missing-activity" name="activity" value={reportActivity} onChange={event => setReportActivity(event.target.value)} required pattern=".*\S.*" className="mt-2 block min-h-11 w-full rounded-xl border border-emerald-200 bg-white px-3 text-base" />
            <button className="mt-4 min-h-11 rounded-full bg-emerald-800 px-5 text-sm font-semibold text-white hover:bg-emerald-900" type="submit">Gửi báo cáo mẫu</button>
          </form>
        </dialog>
        <ul id="activity-reports" hidden={activityTab !== 'attended' || !reportsOpen} aria-live="polite" className="mt-1 space-y-2">
          {missingReports.map((report, index) => {
            const { Icon, card, badge } = reportStyles[report.status];
            return <li key={index} className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 rounded-2xl px-3 py-2.5 sm:gap-x-4 sm:px-4 ${card}`}>
              <h4 className="text-sm leading-snug font-bold wrap-anywhere sm:text-base">{report.activity}</h4>
              <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-1 text-xs font-semibold text-white sm:row-span-2 sm:px-3 ${badge}`}><Icon aria-hidden="true" size={14} />{report.status}</span>
              <p className="col-span-2 text-sm leading-snug wrap-anywhere sm:col-span-1">{report.feedback}</p>
            </li>;
          })}
        </ul>
      </section>

      {section === '#ao-the-quy' && <div className="space-y-5">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Áo, thẻ &amp; quỹ</h2>
        <section aria-label="Áo và thẻ Đội" className="rounded-3xl border border-slate-200 bg-white px-4 shadow-sm sm:px-6">
          <ul className="divide-y divide-slate-100">
            {memberItems.map(item => (
              <li key={item.name} className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 py-4 sm:grid-cols-[auto_1fr_auto]">
                <span className="grid size-12 place-items-center rounded-2xl bg-sky-50 text-brand-strong"><item.Icon size={23} aria-hidden="true" /></span>
                <div><h3 className="font-bold text-ink">{item.name}</h3>
                <p className="mt-1 text-sm text-muted-ink">{item.description}{!receipts[item.id] && ' · Chưa nhận'}</p></div>
                <div className="col-start-2 flex flex-wrap items-center gap-2 sm:col-start-3">
                  {receipts[item.id] ? <span role="status" className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900"><BadgeCheck size={15} aria-hidden="true" />Đã nhận</span>
                    : <button type="button" aria-haspopup="dialog" aria-label={`Xác nhận đã nhận ${item.name}`}
                      onClick={() => {
                        setReceiptItem(item);
                        setReceiptError('');
                        receiptDialog.current?.showModal();
                      }}
                      className="min-h-11 rounded-xl bg-sky-50 px-3 text-sm font-semibold text-brand-strong hover:bg-sky-100">Xác nhận đã nhận</button>}
                </div>
              </li>
            ))}
          </ul>
          <dialog ref={receiptDialog} aria-labelledby="receipt-title" aria-describedby="receipt-note"
            onCancel={event => { if (savingReceipt) event.preventDefault(); }}
            className="fixed inset-0 m-auto w-[min(92vw,24rem)] rounded-3xl bg-white p-5 text-ink shadow-xl backdrop:bg-slate-950/50">
            <h3 id="receipt-title" className="text-xl font-bold">Bạn đã nhận {receiptItem.name}?</h3>
            <p id="receipt-note" className="mt-2 text-sm leading-relaxed text-muted-ink">Chỉ xác nhận khi bạn đã nhận vật phẩm. Sau khi lưu, bạn không thể hoàn tác.</p>
            <p role="alert" className="mt-2 text-sm text-rose-800 empty:hidden">{receiptError}</p>
            <div className="mt-4 flex flex-wrap justify-end gap-2">
              <button type="button" disabled={savingReceipt} onClick={() => receiptDialog.current?.close()} className="min-h-11 rounded-xl bg-slate-100 px-4 text-sm font-semibold">Quay lại</button>
              <button type="button" disabled={savingReceipt} onClick={async () => {
                if (savingReceipt) return;
                setSavingReceipt(true);
                setReceiptError('');
                try {
                  await onConfirmReceipt(receiptItem.id);
                  receiptDialog.current?.close();
                } catch (error) {
                  setReceiptError(error instanceof Error && error.message === 'Vui lòng đăng nhập lại để xác nhận.' ? error.message : 'Chưa lưu được xác nhận. Bạn có thể thử lại.');
                } finally {
                  setSavingReceipt(false);
                }
              }} className="min-h-11 rounded-xl bg-emerald-800 px-4 text-sm font-semibold text-white disabled:opacity-60">{savingReceipt ? 'Đang lưu…' : 'Tôi đã nhận'}</button>
            </div>
          </dialog>
          <div className="border-t border-slate-100 py-4">
            <button type="button" aria-expanded={previewOpen} onClick={() => setPreviewOpen(!previewOpen)}
              className="min-h-11 rounded-xl bg-sky-50 px-4 text-sm font-semibold text-brand-strong">
              {previewOpen ? 'Thu gọn thẻ' : 'Xem trước thẻ thành viên'}
            </button>
            {previewOpen && <div className="mt-4"><MemberCardPreview member={card} /></div>}
          </div>
        </section>

        <section className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-[#143451] to-sky-900 p-5 text-white shadow-sm sm:p-6">
          <span aria-hidden="true" className="pointer-events-none absolute -right-4 top-8 -z-10 grid size-32 rotate-12 place-items-center rounded-3xl bg-sky-100/5 ring-8 ring-sky-100/5">
            <Wallet size={78} strokeWidth={1.4} className="text-sky-100/20" />
          </span>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-semibold"><Wallet aria-hidden="true" size={20} /> Quỹ tháng 11</h3>
            <p role="status" className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">Chưa đóng</p>
          </div>
          <p className="my-4 text-4xl font-bold tracking-tight">20.000 <span className="text-xl">₫</span></p>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-4">
            <p className="flex items-center gap-2 text-sm text-sky-100"><CalendarDays aria-hidden="true" size={17} /> Hạn 30/11/2026 · Đợt thu mẫu</p>
          </div>
        </section>
      </div>}
    </div>
  );
}
