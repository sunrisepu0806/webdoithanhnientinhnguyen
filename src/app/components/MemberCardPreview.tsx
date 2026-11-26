'use client';

import { useEffect, useRef, useState } from 'react';
import type { CardMember } from '@/lib/member-card';

export default function MemberCardPreview({ member }: { member: CardMember }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState('Đang dựng thẻ…');

  useEffect(() => {
    let active = true;
    const target = canvas.current;
    if (!target) return;
    target.hidden = true;
    async function render() {
      try {
        const { drawCard } = await import('@/lib/draw-member-card');
        const buffer = document.createElement('canvas');
        const hasPortrait = await drawCard(buffer, member);
        if (!active || !target) return;
        target.width = buffer.width;
        target.height = buffer.height;
        target.getContext('2d')!.drawImage(buffer, 0, 0);
        target.hidden = false;
        setStatus(hasPortrait ? '' : 'Chưa có ảnh hiển thị. Thẻ dùng ảnh đại diện tạm.');
      } catch {
        if (active) setStatus('Chưa tải được mẫu thẻ. Vui lòng mở lại bản xem trước.');
      }
    }
    setStatus('Đang dựng thẻ…');
    void render();
    return () => { active = false; };
  }, [member]);

  return (
    <figure className="mx-auto w-full max-w-sm">
      <canvas ref={canvas} width={770} height={1140} aria-label={`Bản xem trước thẻ của ${member.name}, ${member.major}, ${member.role}, ${member.team}`}
        className="h-auto w-full rounded-xl border border-sky-100 bg-white shadow-md" />
      <figcaption className="mt-2 text-sm text-muted-ink">
        {member.notice && <p>{member.notice}</p>}
        <p role="status">{status}</p>
      </figcaption>
    </figure>
  );
}
