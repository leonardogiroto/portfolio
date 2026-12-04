import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Ship the (small) stylesheet inside the HTML instead of as separate
    // render-blocking requests: faster first paint on slow mobile networks.
    // Only takes effect in production builds.
    inlineCss: true,
  },
};

export default nextConfig;
