import Image from 'next/image';
import { useCallback, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import type { CardMember } from '@/lib/member-card';
import { emptyReceipts, type MemberReceipts, type ReceiptItem } from '@/lib/member-receipts';
import { QRCodeSVG } from 'qrcode.react';
import { CalendarDays, CheckCircle2, Clock, Flame, House, QrCode, Settings, Shirt } from 'lucide-react';
import MemberSettings, { demoProfile, profileLabels, type MemberProfile } from './MemberSettings';
import MemberDetails, { activities, memberItems, sampleCheckin } from './MemberDetails';
import ActivityScanner from './ActivityScanner';

const memberNavigation = [
  { href: '#tong-quan', label: 'Tổng quan', Icon: House },
  { href: '#hoat-dong', label: 'Hoạt động', Icon: CalendarDays },
  { href: '#ao-the-quy', label: 'Áo, thẻ & quỹ', Icon: Shirt },
  { href: '#cai-dat', label: 'Cài đặt', Icon: Settings },
];

function subscribeToSection(update: () => void) {
  function navigate() {
    update();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', navigate);
  return () => window.removeEventListener('hashchange', navigate);
}

function currentSection() {
  if (['#ao-va-the', '#quy-doi'].includes(window.location.hash)) return '#ao-the-quy';
  return memberNavigation.find(item => item.href === window.location.hash)?.href ?? '#tong-quan';
}

const allActivities = [...activities.team, ...activities.group];
const totalPoints = allActivities.reduce((sum, record) => sum + record.points, 0);

function subscribeToCheckin(update: () => void) {
  window.addEventListener('storage', update);
  window.addEventListener('member-checkin', update);
  return () => { window.removeEventListener('storage', update); window.removeEventListener('member-checkin', update); };
}

export default function MemberAccount({ studentId, initialProfile = demoProfile, initialAvatar = '', issuedCard, initialReceipts = emptyReceipts, receiptToken, onSignOut }: {
  studentId: string; initialProfile?: MemberProfile; initialAvatar?: string; issuedCard?: CardMember; onSignOut: () => void;
  initialReceipts?: MemberReceipts; receiptToken?: string;
}) {
  const section = useSyncExternalStore(subscribeToSection, currentSection, () => '#tong-quan');
  const qrDialog = useRef<HTMLDialogElement>(null);
  const [profile, setProfile] = useState(initialProfile);
  const [avatar, setAvatar] = useState(initialAvatar);
  const checkinKey = 'qnu.sample-checkin.' + studentId + '.' + sampleCheckin.code;
  const checkedIn = useSyncExternalStore(subscribeToCheckin, () => {
    try { return localStorage.getItem(checkinKey) === '1'; } catch { return false; }
  }, () => false);
  const checkIn = useCallback((value: string) => {
    if (value.trim().toUpperCase() !== sampleCheckin.code) return 'Mã không thuộc ca điểm danh thử. Vui lòng kiểm tra mã hoạt động.';
    try {
      if (localStorage.getItem(checkinKey) === '1') return 'Bạn đã điểm danh ca này. Điểm được tính một lần.';
      localStorage.setItem(checkinKey, '1');
      window.dispatchEvent(new Event('member-checkin'));
      return `Đã điểm danh ${sampleCheckin.name} · +${sampleCheckin.points} điểm mẫu.`;
    } catch { return 'Chưa lưu được lượt điểm danh trên trình duyệt. Vui lòng thử lại.'; }
  }, [checkinKey]);
  const [receipts, setReceipts] = useState(() => {
    if (studentId !== 'QNUDEMO') return initialReceipts;
    try {
      return { shirt: localStorage.getItem('QNUDEMO.received.shirt') === '1', card: localStorage.getItem('QNUDEMO.received.card') === '1' };
    } catch {
      return emptyReceipts;
    }
  });
  async function confirmReceipt(item: ReceiptItem) {
    if (receipts[item]) return;
    if (studentId === 'QNUDEMO') {
      localStorage.setItem('QNUDEMO.received.' + item, '1');
      setReceipts(previous => ({ ...previous, [item]: true }));
      return;
    }
    const response = await fetch('/api/tai-khoan-thu', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId, action: 'confirm-receipt', item, token: receiptToken }),
    });
    if (response.status === 401) throw new Error('Vui lòng đăng nhập lại để xác nhận.');
    if (!response.ok) throw new Error('Chưa lưu được xác nhận. Bạn có thể thử lại.');
    const saved: MemberReceipts = await response.json();
    setReceipts(previous => ({ shirt: previous.shirt || saved.shirt, card: previous.card || saved.card }));
  }
  const card = useMemo(() => issuedCard ?? {
    id: studentId, name: profile.name.toLocaleUpperCase('vi'), major: profile.major, team: profile.group,
    role: profile.role, portrait: avatar, notice: 'Thẻ minh họa của tài khoản thử.',
  }, [issuedCard, studentId, profile, avatar]);
  const initials = profile.name.split(/\s+/).slice(-2).map(word => word[0]).join('').toLocaleUpperCase('vi');
  return (
    <div data-member-app className="min-h-[calc(100svh-5rem)] w-full max-w-3xl space-y-4 pb-24">
      <h1 className="sr-only">Không gian thành viên</h1>

      {section === '#tong-quan' && <>
      <section className="overflow-hidden rounded-[2rem] bg-white shadow-sm">
        <div className="relative h-40 bg-sky-200 sm:h-56">
          <Image src="/anh1.jpg" fill sizes="(min-width: 768px) 768px, 100vw" alt="Ảnh tập thể Đội Thanh niên tình nguyện QNU" className="object-cover object-center" />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#123557]/35 to-transparent" />
        </div>
        <div className="relative px-5 pb-6 sm:px-8">
          <div className="-mt-10 grid size-20 place-items-center overflow-hidden rounded-full border-4 border-white bg-sky-100 text-xl font-extrabold text-brand-strong shadow-md sm:-mt-12 sm:size-24 sm:text-2xl">
            {avatar ? <Image src={avatar} unoptimized width={96} height={96} alt={`Ảnh đại diện của ${profile.name}`} className="size-full object-cover" />
              : <span role="img" aria-label={`Ảnh đại diện tạm của ${profile.name}`}>{initials}</span>}
          </div>
          <div className="mt-4">
            <h2 className="text-balance break-words text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">{profile.name}</h2>
            <p className="mt-1.5 text-sm text-muted-ink">MSSV <strong className="font-semibold text-ink">{studentId}</strong> · Thành viên mẫu</p>
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl bg-sky-50 px-4 py-3 sm:grid-cols-[2fr_1fr_1fr]">
            {(['major', 'group', 'role'] as const).map(key => (
              <div key={key} className={key === 'major' ? 'col-span-2 sm:col-span-1' : ''}>
                <dt className="text-xs font-medium text-muted-ink">{profileLabels[key]}</dt>
                <dd className="mt-1 break-words text-sm font-semibold leading-snug text-ink">{profile[key]}</dd>
              </div>
            ))}
          </dl>
          <dl className="mt-5 grid grid-cols-3 divide-x divide-sky-100 border-t border-sky-100 pt-4 text-center">
            {[[activities.team.length + Number(checkedIn), 'Buổi Đội'], [activities.group.length, 'Buổi mảng'], [totalPoints + (checkedIn ? sampleCheckin.points : 0), 'Điểm hoạt động']].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse gap-1"><dt className="text-xs text-muted-ink">{label}</dt><dd className="text-2xl font-bold text-ink">{value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

        <section className="relative isolate flex min-h-40 items-center overflow-hidden rounded-[2rem] bg-linear-to-br from-red-800 via-red-700 to-orange-700 p-6 text-white sm:p-7">
          <div aria-hidden="true" className="pointer-events-none absolute -right-5 -bottom-9 -z-10 grid size-40 rotate-12 place-items-center rounded-[2rem] bg-amber-200/20 ring-12 ring-white/5">
            <Flame size={86} strokeWidth={1.4} className="fill-amber-200/25 text-amber-100/55" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Chuỗi tham gia</h2>
            <p className="mt-3 text-3xl font-extrabold tracking-tight">4 tuần liên tiếp</p>
            <p className="mt-2 text-sm text-orange-50">Chuỗi mẫu</p>
          </div>
        </section>
        <a href="#ao-the-quy" className="block rounded-3xl border border-slate-200 bg-white p-4 shadow-sm hover:border-sky-300 sm:p-5">
          <h2 className="mb-3 text-lg font-bold text-ink">Tình trạng nhận áo và thẻ</h2>
          <div className="grid grid-cols-2 gap-2">
            {memberItems.map(({ name: label, id, Icon: Art }) => {
              const received = receipts[id];
              const Icon = received ? CheckCircle2 : Clock;
              return <div key={label} className={`relative isolate overflow-hidden rounded-2xl p-3 text-white sm:p-4 ${received ? 'bg-emerald-700' : 'bg-slate-800'}`}>
                <span aria-hidden="true" className="pointer-events-none absolute -right-3 -bottom-4 -z-10 grid size-20 -rotate-12 place-items-center rounded-2xl bg-white/5 ring-4 ring-white/5 sm:size-24">
                  <Art size={54} strokeWidth={1.4} className="text-white/25" />
                </span>
                <p className="text-sm font-medium">{label}</p>
                <p className="mt-2 flex items-center gap-2 font-bold"><Icon aria-hidden="true" size={17} />{received ? 'Đã nhận' : 'Chưa nhận'}</p>
              </div>;
            })}
          </div>
        </a>
      </>}
      {section === '#hoat-dong' && <>
        <section className="rounded-3xl bg-linear-to-br from-[#143451] to-sky-900 px-4 py-3.5 text-white shadow-sm sm:px-6 sm:py-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Hoạt động</h2>
            <button type="button" aria-haspopup="dialog" onClick={() => qrDialog.current?.showModal()}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-white px-3 text-sm font-semibold text-brand-strong hover:bg-sky-50"><QrCode size={18} aria-hidden="true" /> QR cá nhân</button>
          </div>
          <ActivityScanner onScan={checkIn} />
        </section>
      <dialog ref={qrDialog} aria-labelledby="qr-title" className="fixed inset-0 m-auto w-[min(90vw,22rem)] rounded-3xl border border-sky-100 bg-white p-6 text-center shadow-2xl backdrop:bg-slate-950/55">
        <h2 id="qr-title" className="text-xl font-bold text-ink">QR cá nhân</h2>
        <p className="mt-2 text-sm text-muted-ink">Xuất trình mã này khi Đội quét thẻ thành viên.</p>
        <QRCodeSVG value={studentId} size={192} marginSize={4} className="mx-auto mt-3" />
        <p className="font-bold text-ink">{studentId}</p>
        <form method="dialog"><button className="mt-5 min-h-11 w-full rounded-full bg-brand-strong text-sm font-semibold text-white">Đóng</button></form>
      </dialog>
      </>}
      <MemberDetails section={section} card={card} receipts={receipts} onConfirmReceipt={confirmReceipt} checkedIn={checkedIn} />
      {section === '#cai-dat' && <MemberSettings profile={profile} onSave={setProfile} avatar={avatar} onSaveAvatar={setAvatar} onSignOut={onSignOut} />}
      <nav aria-label="Điều hướng thành viên" className="fixed inset-x-0 bottom-0 z-40 border-t border-sky-100 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_32px_#12355712] backdrop-blur">
        <div className="mx-auto grid max-w-3xl grid-cols-4 gap-1 py-2">
          {memberNavigation.map(({ href, label, Icon }) => (
            <a key={href} href={href} aria-current={section === href ? 'page' : undefined} className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-center text-[11px] font-semibold text-muted-ink hover:bg-sky-50 aria-[current=page]:bg-sky-100 aria-[current=page]:text-brand-strong sm:text-sm">
              <span className="relative">
                <Icon aria-hidden="true" size={21} />
                {href === '#ao-the-quy' && memberItems.some(item => !receipts[item.id]) &&
                  <span className="absolute -right-1 -top-1 size-2 rounded-full bg-orange-500 ring-2 ring-white"><span className="sr-only">Có vật phẩm để nhận</span></span>}
              </span>
              {label}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}
