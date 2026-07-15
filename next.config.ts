import type { NextConfig } from "next";

const config: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/blog",
        destination: "https://thatonevikash-blogs.vercel.app/blog",
      },
      {
        source: "/blog/:path*",
        destination: "https://thatonevikash-blogs.vercel.app/blog/:path*",
      },
    ];
  },
};

export default config;
