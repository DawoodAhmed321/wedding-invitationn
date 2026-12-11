import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,

  // Development only. Without this, opening the dev server from a phone on the
  // same Wi-Fi (http://192.168.x.x:3000) shows the page but it never becomes
  // interactive, so tapping the envelope does nothing. Each `*` is one
  // address segment; these cover home Wi-Fi and phone-hotspot networks.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],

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
