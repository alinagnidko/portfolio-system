import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Intro } from "./Intro";

const description = `
Перший екран головної: сцена із завісою й ламбрекеном, афіша з іменем у подвійній золотій рамці та рядок «Open to full-time roles».

### Параметри
Параметрів немає: тексти задані в самому блоці.

### Варіанти і стани
Завіса реагує на курсор. Якщо WebGL недоступний, завіса стає простою червоною смугою. При зменшенні руху вигляд без анімації.

### Токени
Розміри сцени \`spacing-stage\`, \`spacing-curtain\`, \`spacing-valance\`, \`spacing-poster-height\`, \`container-poster\`, \`container-tagline\`; кольори \`curtain\`, \`accent\`, \`surface\`; анімації \`animate-reveal\`, \`animate-cue\`; клас \`screen-intro\`.

### Коли використовувати
- Так: першим блоком головної, один на сторінку, позначений \`data-intro\`.
- Ні: на інших сторінках (там свій перший екран).

### Як брати в код
\`\`\`tsx
<Intro />
\`\`\`
`;

const meta = {
  title: "Blocks/Home intro",
  component: Intro,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // A block of a page has no padding around it and is shown in a frame of its own in Docs.
    bare: true,
    docs: { description: { component: description }, story: { inline: false, iframeHeight: 640 } },
  },
  args: {},
} satisfies Meta<typeof Intro>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
