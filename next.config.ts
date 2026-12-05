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
  turbopack: {
    ignoreIssue: [
      // Turbopack can't read AVIF files to resize or re-encode them. Ours are
      // already encoded at their final sizes (see Introduction.tsx), so being
      // emitted as they are is exactly what we want.
      { path: '**/src/assets/images/*.avif', title: /AVIF image not supported/ },
    ],
  },
};

export default nextConfig;
