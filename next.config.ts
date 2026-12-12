import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  async redirects() {
    return [{ source: '/contact', destination: '/hablemos', permanent: true }]
  },
};

export default nextConfig;
