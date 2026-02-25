import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",             // aman untuk Vercel, bukan 'export'
  reactStrictMode: false,           // sesuai kebutuhanmu
  typescript: {
    ignoreBuildErrors: false,       // saranku: false supaya error ketahuan
  },
  images: {
    // kalau kamu butuh setelan dari JS tadi:
    unoptimized: true,              // opsional, boleh dihapus kalau tidak perlu
  },
  trailingSlash: true,              // kalau kamu ingin semua URL ber-slash di akhir
};

export default nextConfig;
