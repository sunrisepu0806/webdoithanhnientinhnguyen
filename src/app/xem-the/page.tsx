import { notFound } from 'next/navigation';
import XemThe from './XemThe';

// Trang thử thẻ thành viên: chỉ dùng khi chạy trên máy, web thật báo không tìm thấy
export default function Page() {
  if (process.env.NODE_ENV !== 'development') notFound();
  return <XemThe />;
}
