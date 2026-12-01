import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Storybook is built into public/storybook. A redirect (not a rewrite) is used, so the
  // files it loads with relative paths are found.
  async redirects() {
    return [{ source: "/storybook", destination: "/storybook/index.html", permanent: false }];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
