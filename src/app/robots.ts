import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/dang-nhap', '/xem-the'] },
    sitemap: 'https://dtntnqnu.io.vn/sitemap.xml',
  };
}
