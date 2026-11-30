'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { mucLuc } from '@/app/_trang-chu/noi-dung';

const navLinks = mucLuc.map(muc => ({ id: muc.id, name: muc.ten, href: '/#' + muc.id }));

export default function ThanhDieuHuong() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');

  // Sáng mục đang xem khi cuộn trang chủ
  useEffect(() => {
    if (pathname !== '/') return;
    const sections = navLinks.map(link => document.getElementById(link.id)).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveId(visible[0].target.id);
      else if (window.scrollY < 200) setActiveId('');
    }, { rootMargin: '-35% 0px -60% 0px' });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  // Theo dõi cuộn trang: Cập nhật thanh tiến trình & trạng thái nổi của Header
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      }
      setIsScrolled(totalScroll > 15);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Đóng menu khi chuyển trang
  const [trangTruoc, setTrangTruoc] = useState(pathname);
  if (pathname !== trangTruoc) {
    setTrangTruoc(pathname);
    setMenuOpen(false);
  }

  // Khóa cuộn trang khi menu mobile mở
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [menuOpen]);

  return (
    <header
      className={`w-full sticky top-0 z-50 select-none transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-md shadow-sky-950/5 border-b border-sky-100/80'
          : 'bg-[#f8fbff]/95 backdrop-blur-sm border-b border-sky-100/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 h-20 lg:h-16 flex items-center justify-between lg:justify-start lg:gap-4">
        
        {/* LOGO VỚI HIỆU ỨNG TƯƠNG TÁC */}
        <Link href="/" className="flex items-center gap-3 lg:gap-2.5 group z-50 lg:mr-auto">
          <div className="w-11 h-11 sm:w-12 sm:h-12 lg:size-10 flex items-center justify-center shrink-0 overflow-hidden rounded-full bg-white shadow-sm">
            <img
              src="/logo-192.webp"
              alt="Logo Đội Thanh Niên Tình Nguyện QNU"
              className="w-full h-full object-contain rounded-full transition-transform duration-300 group-hover:rotate-[-3deg]"
            />
          </div>
          <div className="leading-tight">
            <span className="block text-[10px] sm:text-[11px] font-bold text-ink tracking-wider uppercase group-hover:text-ink transition-colors">
              ĐỘI THANH NIÊN TÌNH NGUYỆN QNU
            </span>
            <span className="block text-sm sm:text-base font-black text-brand-ink group-hover:text-brand-strong transition-colors">
              ĐẠI HỌC QUY NHƠN
            </span>
          </div>
        </Link>

        {/* MENU ĐIỀU HƯỚNG DESKTOP */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full border border-sky-100 bg-white p-1 shadow-sm shadow-sky-900/5">
          {navLinks.map((link) => {
            const isActive = pathname === '/' && activeId === link.id;
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`flex items-center whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  isActive
                    ? 'bg-sky-100 text-brand-strong'
                    : 'text-muted-ink hover:bg-sky-50 hover:text-brand-ink'
                }`}
              >
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
          aria-expanded={menuOpen}
          aria-controls="menu-di-dong"
          className="lg:hidden p-2.5 rounded-full text-body-ink hover:text-brand-ink hover:bg-white border border-slate-200/80 focus-visible:outline-2 focus-visible:outline-sky-600 transition-all active:scale-90 z-50 bg-white/70 backdrop-blur-sm"
        >
          <div className="w-5 h-4 flex flex-col justify-between items-center relative">
            <span
              className={`w-5 h-0.5 bg-current rounded-full transition-all duration-300 transform ${
                menuOpen ? 'rotate-45 translate-y-1.5' : ''
              }`}
            />
            <span
              className={`w-5 h-0.5 bg-current rounded-full transition-opacity duration-300 ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`w-5 h-0.5 bg-current rounded-full transition-all duration-300 transform ${
                menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </div>
        </button>

      </div>

      {/* THANH TIẾN TRÌNH CUỘN TRANG */}
      <div className="absolute bottom-0 left-0 w-full h-[2.5px] bg-slate-200/30">
        <div
          className="h-full bg-gradient-to-r from-sky-700 via-sky-500 to-sky-300 transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* MENU MOBILE TRƯỢT XUỐNG VỚI HIỆU ỨNG SO LE */}
      <div
        id="menu-di-dong"
        className={`lg:hidden fixed inset-x-0 top-20 bg-white/95 backdrop-blur-xl border-b border-sky-100 shadow-2xl transition-all duration-300 ease-in-out origin-top ${
          menuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto visible'
            : 'opacity-0 -translate-y-4 pointer-events-none invisible'
        }`}
        style={{ height: 'calc(100vh - 80px)' }}
      >
        <div className="flex flex-col h-full justify-between px-6 py-6 overflow-y-auto">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link, idx) => {
              const isActive = pathname === '/' && activeId === link.id;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    transitionDelay: menuOpen ? `${idx * 40}ms` : '0ms',
                    transform: menuOpen ? 'translateX(0)' : 'translateX(-12px)',
                    opacity: menuOpen ? 1 : 0,
                  }}
                  className={`flex items-center justify-between px-5 py-3.5 rounded-full text-base font-bold transition-all duration-300 ${
                    isActive
                      ? 'bg-sky-50 text-brand-ink border border-sky-100 shadow-sm'
                      : 'text-body-ink hover:bg-slate-50 hover:text-brand-ink'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-sky-700" />
                    )}
                    {link.name}
                  </span>
                  <svg
                    className="w-4 h-4 text-muted-ink"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-slate-100 text-center space-y-2">
            <p className="text-xs font-semibold text-muted-ink">
              Trường Đại học Quy Nhơn
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
