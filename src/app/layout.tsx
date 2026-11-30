import type { Metadata } from 'next';
import Header from '../thanh-phan/khung-giao-dien/ThanhDieuHuong'; 
import ChanTrang from '../thanh-phan/khung-giao-dien/ChanTrang'; 
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://dtntnqnu.io.vn'),
  title: 'Đội Thanh Niên Tình Nguyện QNU - Đại Học Quy Nhơn',
  description: 'Kết nối sức trẻ – Lan tỏa yêu thương',
  icons: {
    icon: '/logo-192.png',
    shortcut: '/logo-192.png',
    apple: '/logo-192.png',
  },
  openGraph: {
    title: 'Đội Thanh Niên Tình Nguyện QNU - Đại Học Quy Nhơn',
    description: 'Kết nối sức trẻ – Lan tỏa yêu thương',
    url: 'https://dtntnqnu.io.vn',
    siteName: 'Đội Thanh Niên Tình Nguyện QNU',
    images: [
      {
        url: '/chia-se.jpg',
        width: 1200,
        height: 630,
        alt: 'Đội Thanh Niên Tình Nguyện QNU cùng băng rôn Mùa hè xanh 2026',
      },
    ],
    locale: 'vi_VN',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" style={{ colorScheme: 'light' }} className="light" data-scroll-behavior="smooth">
      <body 
        style={{ colorScheme: 'light' }} 
        className="min-h-screen flex flex-col justify-between bg-white text-body-ink antialiased selection:bg-sky-700 selection:text-white"
      >
        <Header />
        
        <main className="flex-1 w-full bg-white">
          {children}
        </main>

        <ChanTrang />
      </body>
    </html>
  );
}