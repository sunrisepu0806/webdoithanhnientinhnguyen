import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cho phép mở bản chạy thử từ điện thoại cùng mạng Wi-Fi (chỉ có tác dụng khi chạy `next dev`)
  allowedDevOrigins: ["192.168.*.*"],
  // Link cũ /diem-den/... vẫn mở được, tự chuyển sang /diemden/...
  // Header bảo vệ cho mọi trang: không cho web khác nhúng trang (chống bấm lừa ở trang đăng nhập),
  // trình duyệt không đoán sai loại tệp, không gửi đường dẫn đầy đủ sang web khác
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=(), payment=()" },
        ...(process.env.NODE_ENV === "production" ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }] : []),
      ],
    }];
  },
  async redirects() {
    return [{ source: "/diem-den/:so", destination: "/diemden/:so", permanent: true }];
  },
};

export default nextConfig;
