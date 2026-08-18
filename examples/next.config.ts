// Reference implementation from "Migrating WordPress to Next.js on Vercel":
// https://www.ultraredesign.com/blog/wordpress-to-nextjs-guide
//
// Replace the source/destination pairs below with your actual redirect map,
// built from your old .htaccess rules and any redirects your SEO plugin
// (Yoast, Rank Math) was managing. Every 301 you don't carry forward is
// link equity and rankings you're giving up.

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/old-blog-path/:slug", destination: "/blog/:slug", permanent: true },
      { source: "/category/:cat", destination: "/blog/category/:cat", permanent: true },
    ];
  },
};

export default nextConfig;
