import type { NextConfig } from "next";
import { env } from "@/configs/env.config";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },

  redirects: async () => [
    {
      source: "/",
      destination: env.NEXT_PUBLIC_BASEPATH || "/home",
      permanent: true,
    },
  ],
};

export default nextConfig;
