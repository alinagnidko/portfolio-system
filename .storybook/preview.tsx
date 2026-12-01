import type { Preview } from "@storybook/nextjs-vite";
import { fontVariables } from "../src/app/fonts";
import "../src/app/globals.css";

// Font variables go on <html> (as in the site layout), so docs pages without stories get them too.
document.documentElement.classList.add(...fontVariables.split(" "));

const preview: Preview = {
  decorators: [
    (Story) => (
      // Components are shown on the page background, so light text stays readable in Docs too.
      <div className={`${fontVariables} bg-canvas p-6 text-ink`}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
