import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["gsap"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
