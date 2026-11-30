import type { NextConfig } from "next";

const config: NextConfig = {
  outputFileTracingIncludes: { "/**": ["./content/blog/**/*"] },
  experimental: {
    cpus: 2,
  },
};

export default config;
