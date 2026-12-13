import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,

  partialPrefetching: true,

  async redirects() {
    return [
      {
        source: "/resources",
        destination: "/supply-chain/resources",
        permanent: true,
      },
      {
        source: "/resources/article/:slug",
        destination: "/article/:slug",
        permanent: true,
      },
    ];
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
