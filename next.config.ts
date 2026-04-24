import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
    qualities: [60, 75, 85, 95],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
