import type { Preview } from "@storybook/nextjs-vite";
import { fontVariables } from "../src/app/fonts";
import "../src/app/globals.css";

// Font variables go on <html> (as in the site layout), so docs pages without stories get them too.
document.documentElement.classList.add(...fontVariables.split(" "));

const preview: Preview = {
  decorators: [
    (Story, context) => (
      // Components are shown on the page background, so light text stays readable in Docs too.
      // A block of a page ("bare") fills the whole width, so it has no padding around it.
      <div className={`${fontVariables} bg-canvas text-ink ${context.parameters.bare ? "" : "p-6"}`}>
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
