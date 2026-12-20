import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the dev server be opened at 127.0.0.1 (needed for the Keystatic GitHub App setup).
  allowedDevOrigins: ["127.0.0.1"],
  // Storybook is built into public/storybook. A redirect (not a rewrite) is used, so the
  // files it loads with relative paths are found.
  async redirects() {
    return [
      { source: "/storybook", destination: "/storybook/index.html", permanent: false },
      // The cases were at /projects for a while; old links still open them.
      { source: "/projects", destination: "/work", permanent: false },
      { source: "/projects/:slug", destination: "/work/:slug", permanent: false },
    ];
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
