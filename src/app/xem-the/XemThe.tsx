'use client';

import { useState, type FormEvent } from 'react';
import MemberCardPreview from '@/app/components/MemberCardPreview';
import type { CardMember } from '@/lib/member-card';

export default function CardLookup() {
  const [member, setMember] = useState<CardMember | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setMember(null);
    setError('');
    try {
      const response = await fetch('/api/xem-the', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: data.get('key'), id: String(data.get('id')).trim() }) });
      if (!response.ok) throw new Error(response.status === 403 ? 'Kiểm tra mã xem trước trên máy này.' : 'Không tìm thấy hồ sơ với MSSV này.');
      setMember(await response.json());
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Chưa tải được thẻ.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <h1 className="text-2xl font-bold text-ink">Xem trước thẻ thành viên</h1>
      <form method="post" autoComplete="off" onSubmit={search} className="flex flex-wrap items-end gap-3 rounded-2xl bg-sky-50 p-4">
        <label className="grow text-sm font-semibold">Mã xem trước
          <input required type="password" name="key" autoComplete="one-time-code" className="mt-1 block w-full rounded-xl border border-sky-200 bg-white p-3" /></label>
        <label className="grow text-sm font-semibold">MSSV
          <input name="id" inputMode="numeric" pattern="[0-9]{10}" placeholder="Để trống để xem thẻ mẫu" className="mt-1 block w-full rounded-xl border border-sky-200 bg-white p-3" /></label>
        <button disabled={busy} className="rounded-xl bg-brand-strong px-5 py-3 text-sm font-semibold text-white">{busy ? 'Đang tìm…' : 'Xem thẻ'}</button>
      </form>
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      {member && <MemberCardPreview member={member} />}
    </section>
  );
}
