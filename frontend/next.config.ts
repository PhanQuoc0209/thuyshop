import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "miraemb.s3.ap-southeast-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "miraemb.com",
      },
    ],
  },
};

export default nextConfig;
