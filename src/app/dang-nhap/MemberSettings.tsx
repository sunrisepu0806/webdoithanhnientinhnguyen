import { useState, type FormEvent } from 'react';
import { ChevronDown, LogOut, Mail, MessageCircle, UserRoundPen } from 'lucide-react';
import AvatarSettings from './AvatarSettings';

export const demoProfile = { name: 'Nguyễn Minh Anh', major: 'Công nghệ thông tin', group: 'Tổ 1', role: 'Thành viên' };
export type MemberProfile = typeof demoProfile;
export const profileLabels = { name: 'Họ và tên', major: 'Ngành học', group: 'Tổ', role: 'Chức vụ' } as const;

export default function MemberSettings({ profile, onSave, avatar, onSaveAvatar, onSignOut }: {
  profile: MemberProfile;
  avatar: string;
  onSaveAvatar: (photo: string) => void;
  onSave: (profile: MemberProfile) => void;
  onSignOut: () => void;
}) {
  const [message, setMessage] = useState('');

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = { ...profile };
    for (const key of Object.keys(profileLabels) as (keyof MemberProfile)[]) {
      next[key] = String(data.get(key) ?? '').trim();
      if (!next[key]) {
        setMessage('Vui lòng nhập ' + profileLabels[key].toLowerCase() + '.');
        return;
      }
    }
    onSave(next);
    setMessage('Đã lưu thông tin vào hồ sơ mẫu.');
  }

  return (
    <section className="rounded-[2rem] bg-white p-5 text-body-ink shadow-sm sm:p-7">
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-ink">Cài đặt</h2>
          <AvatarSettings avatar={avatar} onSave={onSaveAvatar} />
          <details className="group rounded-2xl border border-sky-100 bg-sky-50">
            <summary className="flex cursor-pointer list-none items-center gap-3 p-4 font-semibold text-ink">
              <UserRoundPen size={20} className="text-brand-strong" /> Sửa thông tin cá nhân
              <ChevronDown size={17} className="ml-auto group-open:rotate-180" />
            </summary>
            <form onSubmit={save} onChange={() => setMessage('')} className="space-y-3 px-4 pb-4">
              {(Object.keys(profileLabels) as (keyof MemberProfile)[]).map(key => (
                <label key={key} className="block text-sm font-medium text-muted-ink">{profileLabels[key]}
                  <input name={key} required maxLength={100} defaultValue={profile[key]} className="mt-1 block min-h-11 w-full rounded-xl border border-sky-200 bg-white px-3 text-base text-ink" />
                </label>
              ))}
              <button className="min-h-11 rounded-xl bg-brand-strong px-5 text-sm font-semibold text-white">Lưu thay đổi</button>
              <p role="status" className="text-sm text-brand-strong empty:hidden">{message}</p>
            </form>
          </details>
          <section className="mt-4 rounded-2xl border border-slate-200 p-4">
            <h3 className="font-semibold text-ink">Cần tư vấn?</h3>
            <p className="mt-1 text-sm leading-6 text-muted-ink">Liên hệ Đội để hỏi về hồ sơ, điểm danh hoặc các khoản đóng góp.</p>
            <div className="mt-2 flex flex-wrap gap-x-5">
              <a href="https://www.facebook.com/DTNTNQNU/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-strong"><MessageCircle size={17} /> Fanpage Đội</a>
              <a href="mailto:doithanhnientinhnguyenqnu23@gmail.com" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-strong"><Mail size={17} /> Email Đội</a>
            </div>
          </section>
          <button type="button" onClick={onSignOut} className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-rose-50 text-sm font-semibold text-rose-800 hover:bg-rose-100">
            <LogOut size={16} /> Đăng xuất
          </button>
    </section>
  );
}
