import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compiler: {
    styledComponents: true,
  },
  output: "standalone",
  async redirects() {
    return [
      {
        source: '/',
        destination: '/filmes',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
