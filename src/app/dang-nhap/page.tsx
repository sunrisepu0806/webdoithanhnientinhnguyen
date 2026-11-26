import type { Metadata } from 'next';
import Image from 'next/image';
import { Heart, Sparkles } from 'lucide-react';
import LoginForm from './LoginForm';

export const metadata: Metadata = {
  title: 'Đăng nhập thành viên | Đội TNTN QNU',
};

export default function TrangDangNhap() {
  return (
    <section className="grid min-h-[calc(100svh-5rem)] place-items-center bg-[#eff5fa] px-4 py-6 md:px-8 md:py-10 lg:min-h-[calc(100svh-4rem)]">
      <LoginForm>
        <figure className="relative isolate flex items-center gap-3 overflow-hidden rounded-[1.75rem] bg-[linear-gradient(145deg,#e2f0ff,#f1f8ff_62%,#fff0f3)] px-4 py-3 md:min-h-[500px] md:flex-col md:justify-center md:gap-7 md:px-8 md:py-6 md:text-center">
          <span aria-hidden="true" className="absolute -top-12 -right-12 -z-10 size-32 rounded-full bg-white/50 md:size-64" />
          <span aria-hidden="true" className="absolute -bottom-16 -left-10 -z-10 hidden rounded-full bg-sky-200/40 md:block md:size-72" />
          <div className="relative shrink-0 rounded-full bg-white p-1.5 shadow-lg shadow-sky-900/10 ring-4 ring-white/60 md:p-4">
            <Sparkles aria-hidden="true" className="absolute -top-1 hidden text-sky-600 md:-right-12 md:block md:size-9" />
            <Heart aria-hidden="true" className="absolute -bottom-1 hidden -rotate-12 fill-rose-100 text-rose-400 md:-left-12 md:block md:size-8" />
            <Image src="/logo.png" width={152} height={152} alt="" className="size-11 rounded-full object-contain md:size-32 lg:size-[152px]" />
          </div>
          <figcaption className="text-sm font-bold leading-tight tracking-tight text-ink md:max-w-80 md:text-2xl lg:text-3xl">
            Đội Thanh niên tình nguyện QNU
          </figcaption>
        </figure>
      </LoginForm>
    </section>
  );
}
