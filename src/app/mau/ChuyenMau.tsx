import Link from 'next/link';

const mau = [
  { href: '/mau/1', ten: 'Mẫu 1', moTa: 'Tối giản' },
  { href: '/mau/2', ten: 'Mẫu 2', moTa: 'Năng động' },
  { href: '/mau/3', ten: 'Mẫu 3', moTa: 'Xanh tình nguyện' },
  { href: '/mau/4', ten: 'Mẫu 4', moTa: 'Pastel' },
  { href: '/mau/5', ten: 'Mẫu 5', moTa: 'Sổ tay' },
  { href: '/', ten: 'Hiện tại', moTa: '' },
];

export default function ChuyenMau({ hienTai }: { hienTai: string }) {
  return (
    <nav aria-label="Chuyển mẫu giao diện" className="fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4">
      <ul className="flex gap-1 rounded-full bg-slate-950/90 p-1.5 text-xs font-semibold text-white shadow-2xl ring-1 ring-white/10 backdrop-blur">
        {mau.map(item => (
          <li key={item.href}>
            <Link href={item.href} aria-current={item.href === hienTai ? 'page' : undefined}
              className={`flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 transition sm:px-3.5 ${item.href === hienTai ? 'bg-white text-slate-950' : 'hover:bg-white/10'}`}>
              {item.ten}{item.moTa && <span className="hidden opacity-60 sm:inline">· {item.moTa}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
