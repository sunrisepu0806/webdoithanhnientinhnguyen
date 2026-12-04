import type { MetadataRoute } from 'next';
import { taiDiemDen } from '@/lib/ban-do';

const GOC = 'https://dtntnqnu.io.vn';

// Trang chủ, câu chuyện của Đội và trang riêng từng điểm đến (gồm điểm mới thêm ở trang quản trị)
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const diem = await taiDiemDen();
  return [
    { url: GOC, changeFrequency: 'weekly', priority: 1 },
    { url: `${GOC}/cauchuyen`, changeFrequency: 'monthly', priority: 0.8 },
    ...diem.map(d => ({ url: `${GOC}/diemden/${d.so}`, changeFrequency: 'monthly' as const, priority: 0.6 })),
  ];
}
