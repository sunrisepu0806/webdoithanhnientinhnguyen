import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cho phép mở bản chạy thử từ điện thoại cùng mạng Wi-Fi (chỉ có tác dụng khi chạy `next dev`)
  allowedDevOrigins: ["192.168.*.*"],
};

export default nextConfig;
