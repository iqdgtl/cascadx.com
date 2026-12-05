import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/technology/hosted-payment",
        destination: "/technology/payment-link",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
