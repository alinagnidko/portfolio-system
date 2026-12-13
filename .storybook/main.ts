import type { StorybookConfig } from "@storybook/nextjs-vite";
import tailwindcss from "@tailwindcss/vite";
import tls from "node:tls";
import { fileURLToPath } from "node:url";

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
    config.plugins = [
      ...(config.plugins ?? []),
      tailwindcss(),
      {
        // The form sends mail through a server action; here it is replaced by a stand-in that sends nothing.
        name: "stand-in-for-the-contact-action",
        enforce: "pre",
        resolveId(source: string, importer?: string) {
          const from = importer?.replace(/\\/g, "/") ?? "";
          if (source === "./actions" && from.endsWith("/src/app/_home/ContactForm.tsx")) {
            return fileURLToPath(new URL("./mocks/actions.ts", import.meta.url));
          }
        },
      },
    ];
    return config;
  },
};

export default config;
