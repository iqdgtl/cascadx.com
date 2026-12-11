import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/technology/hosted-payment",
        destination: "/technology/payment-link",
        permanent: true,
      },
      {
        source: "/technology/ai-routing",
        destination: "/technology/orchestration",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
