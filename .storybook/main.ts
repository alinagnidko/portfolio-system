import type { StorybookConfig } from "@storybook/nextjs-vite";
import tailwindcss from "@tailwindcss/vite";
import tls from "node:tls";

// Also trust the certificates installed in the operating system (as browsers do).
// Without this, downloading Google Fonts fails on computers where an antivirus or proxy
// re-signs HTTPS traffic. Certificate checks stay on; this applies to Storybook only.
tls.setDefaultCACertificates?.([
  ...tls.getCACertificates("default"),
  ...tls.getCACertificates("system"),
]);

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: "@storybook/nextjs-vite",
  // Storybook runs on Vite, so Tailwind needs its own plugin here.
  viteFinal: async (config) => {
    config.plugins = [...(config.plugins ?? []), tailwindcss()];
    return config;
  },
};

export default config;
