'use client';

import { useState, useSyncExternalStore, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import MemberAccount from './MemberAccount';
import type { MemberProfile } from './MemberSettings';
import type { CardMember } from '@/lib/member-card';
import type { MemberReceipts } from '@/lib/member-receipts';

const demoStudentId = 'QNUDEMO';
function subscribeToHash(listener: () => void) {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
}
function trialToken() {
  if (process.env.NODE_ENV !== 'development') return '';
  return /^#vao-ngay=([a-f0-9]{64})$/.exec(window.location.hash)?.[1] ?? '';
}
const inputStyle = 'mt-2 h-12 w-full rounded-2xl border border-sky-100 bg-sky-50/70 px-4 text-base text-ink outline-none transition focus:border-brand-ink focus:bg-white focus:ring-4 focus:ring-sky-100';

export default function LoginForm({ children }: { children: ReactNode }) {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [demoPassword, setDemoPassword] = useState(demoStudentId);
  const [mustChangePassword, setMustChangePassword] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [trial, setTrial] = useState<{profile: MemberProfile; avatar: string; card?: CardMember; receipts: MemberReceipts; receiptToken: string} | null>(null);
  const [initialPassword, setInitialPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const token = useSyncExternalStore(subscribeToHash, trialToken, () => '');

  async function enterTrial() {
    if (!token || busy) return;
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch('/api/tai-khoan-thu', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: 'QNU-THU01', oneTimeToken: token }),
      });
      if (!response.ok) {
        setMessage('Liên kết đã hết hạn hoặc đã được dùng. Bạn có thể đăng nhập bằng mật khẩu.');
        return;
      }
      const result = await response.json();
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
      setPassword('');
      setTrial(result);
      setSignedIn(true);
    } catch {
      setMessage('Chưa kết nối được với bản thử. Bạn thử lại nhé.');
    } finally {
      setBusy(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const id = studentId.trim().toUpperCase();
    if (process.env.NODE_ENV === 'development' && id === 'QNU-THU01') {
      if (busy) return;
      if (mustChangePassword && password !== new FormData(event.currentTarget).get('confirmation')) {
        setMessage('Hai mật khẩu chưa khớp.');
        return;
      }
      setBusy(true);
      try {
        const response = await fetch('/api/tai-khoan-thu', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ studentId: id, password: mustChangePassword ? initialPassword : password, newPassword: mustChangePassword ? password : undefined }),
        });
        if (!response.ok) {
          setMessage(response.status === 400 ? 'Chọn mật khẩu mới từ 8 đến 256 ký tự, khác mã tài khoản và mật khẩu tạm.' : 'Không đăng nhập được. Kiểm tra lại thông tin tài khoản thử.');
          return;
        }
        const result = await response.json();
        setMessage('');
        setVisible(false);
        setPassword('');
        if (result.first) {
          setInitialPassword(password);
          setMustChangePassword(true);
        } else {
          setInitialPassword('');
          setMustChangePassword(false);
          setTrial(result);
          setSignedIn(true);
        }
      } catch {
        setMessage('Chưa kết nối được với bản thử. Bạn thử lại nhé.');
      } finally {
        setBusy(false);
      }
      return;
    }
    if (mustChangePassword) {
      const confirmation = new FormData(event.currentTarget).get('confirmation');
      if (password.trim().length < 8 || password.trim().toUpperCase() === demoStudentId) {
        setMessage('Mật khẩu mới phải có ít nhất 8 ký tự và khác mã sinh viên.');
        return;
      }
      if (password !== confirmation) {
        setMessage('Hai mật khẩu chưa khớp.');
        return;
      }
      setDemoPassword(password);
      setMustChangePassword(false);
      setPassword('');
      setVisible(false);
      setSignedIn(true);
      return;
    }

    if (studentId.trim().toUpperCase() === demoStudentId && password === demoPassword) {
      setPassword('');
      setVisible(false);
      if (demoPassword === demoStudentId) {
        setMustChangePassword(true);
        setMessage('');
      } else {
        setSignedIn(true);
      }
    } else {
      setMessage('Mã sinh viên hoặc mật khẩu chưa đúng.');
    }
  }

  function fillDemo() {
    setStudentId(demoStudentId);
    setPassword(demoPassword === demoStudentId ? demoStudentId : '');
    setMessage('');
  }

  if (signedIn) {
    return <MemberAccount studentId={trial ? 'QNU-THU01' : demoStudentId} initialProfile={trial?.profile} initialAvatar={trial?.avatar} issuedCard={trial?.card}
      initialReceipts={trial?.receipts} receiptToken={trial?.receiptToken}
      onSignOut={() => { setTrial(null); setSignedIn(false); }} />;
  }

  return (
    <div className="grid w-full max-w-5xl rounded-[2.25rem] border border-white bg-white p-2.5 shadow-xl shadow-sky-900/10 md:grid-cols-2">
      <div className="order-2 my-auto px-4 py-7 sm:px-8 md:order-0 lg:px-12 lg:py-12">
      <h1 className="text-[1.65rem] font-extrabold tracking-tight text-ink sm:text-3xl lg:text-4xl">Đăng nhập <span className="whitespace-nowrap text-brand-ink">thành viên</span></h1>
      {token && !mustChangePassword ? <div className="mt-5">
        <p className="mb-3 text-sm text-muted-ink">Tài khoản thử · QNU-THU01</p>
        <button type="button" onClick={enterTrial} disabled={busy} className="flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-brand-strong px-4 font-semibold text-white hover:bg-sky-800 disabled:opacity-60">
          {busy ? 'Đang đăng nhập…' : 'Đăng nhập ngay'} <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div> : !mustChangePassword && (
        <p className="mt-3 text-sm leading-6 text-muted-ink">Ở lần đầu, nhập mã sinh viên vào cả hai ô rồi đặt mật khẩu mới.</p>
      )}
      <form onSubmit={submit} onChange={() => setMessage('')} className="mt-7 space-y-5">
        {mustChangePassword ? (
          <div>
            <h2 className="text-xl font-bold text-ink">Đổi mật khẩu lần đầu</h2>
            <p className="mt-2 text-sm text-muted-ink">Đặt mật khẩu mới cho tài khoản {studentId.trim().toUpperCase()} để tiếp tục.</p>
          </div>
        ) : <div>
          <label htmlFor="student-id" className="text-sm font-semibold text-ink">Mã sinh viên</label>
          <input id="student-id" name="username" autoComplete="username" autoCapitalize="characters" spellCheck={false} required placeholder="Nhập mã sinh viên" className={inputStyle + ' uppercase placeholder:normal-case'}
            value={studentId} onChange={event => setStudentId(event.target.value.replace(/\s+/g, '').toUpperCase())} />
        </div>}
        <div>
          <label htmlFor="password" className="text-sm font-semibold text-ink">{mustChangePassword ? 'Mật khẩu mới' : 'Mật khẩu'}</label>
          <div className="relative">
            <input id="password" name="password" type={visible ? 'text' : 'password'} autoComplete={mustChangePassword ? 'new-password' : 'current-password'} required placeholder={mustChangePassword ? 'Ít nhất 8 ký tự' : 'Nhập mật khẩu'} className={inputStyle + ' pr-14'}
              value={password} onChange={event => setPassword(event.target.value)} />
            <button type="button" aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} onClick={() => setVisible(!visible)}
              className="absolute right-1 bottom-0 grid size-12 place-items-center rounded-xl text-muted-ink hover:text-brand-ink">
              {visible ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>
        </div>
        {mustChangePassword && (
          <div>
            <label htmlFor="confirmation" className="text-sm font-semibold text-ink">Nhập lại mật khẩu mới</label>
            <input id="confirmation" name="confirmation" type="password" autoComplete="new-password" required className={inputStyle} />
          </div>
        )}
        <button type="submit" disabled={busy} aria-busy={busy} className="flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-brand-strong px-4 font-semibold text-white shadow-md shadow-sky-700/20 transition hover:bg-sky-800 disabled:cursor-wait disabled:opacity-60">
          {busy ? (mustChangePassword ? 'Đang lưu…' : 'Đang đăng nhập…') : mustChangePassword ? 'Lưu mật khẩu' : 'Đăng nhập'} <ArrowRight size={18} aria-hidden="true" />
        </button>
        <p role="status" className="text-sm leading-6 text-ink empty:hidden">{message}</p>
        {!mustChangePassword && <div className="flex flex-wrap justify-center gap-x-2 border-t border-slate-200 pt-4 text-center">
          <button type="button" onClick={() => {
            setPassword('');
            setVisible(false);
            setMessage('');
            setSignedIn(true);
          }} className="min-h-11 rounded-full bg-sky-100 px-4 text-sm font-semibold text-brand-strong hover:bg-sky-200">
            Vào ngay bản mẫu
          </button>
          <button type="button" onClick={fillDemo} className="min-h-11 px-3 text-sm font-semibold text-brand-ink underline decoration-sky-200 underline-offset-4 hover:decoration-current">
            Điền tài khoản mẫu
          </button>
        </div>}
      </form>
      </div>
      {children}
    </div>
  );
}
