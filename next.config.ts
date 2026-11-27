import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cho phép mở bản chạy thử từ điện thoại cùng mạng Wi-Fi (chỉ có tác dụng khi chạy `next dev`)
  allowedDevOrigins: ["192.168.*.*"],
  // Link cũ /diem-den/... vẫn mở được, tự chuyển sang /diemden/...
  async redirects() {
    return [{ source: "/diem-den/:so", destination: "/diemden/:so", permanent: true }];
  },
};

export default nextConfig;
