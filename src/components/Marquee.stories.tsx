import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Marquee } from "./Marquee";

const description = `
Вивіска з лампочками для однієї короткої фрази.

### Параметри
\`lines\`: рядки фрази. \`highlightLast\`: червоний останній рядок, за замовчуванням \`true\`.

### Варіанти і стани
З виділенням останнього рядка або без. Станів немає.

### Токени
\`board\`, \`paper\`, \`canvas\`, \`curtain\`, \`accent\`; \`text-quote\`, \`font-bold\`; \`rounded-sign\`, \`container-sign\`; \`marquee-bulbs\`.

### Коли використовувати
Так: одна пауза між блоками. Ні: для звичайного тексту чи кількох фраз на сторінці.

### Як брати в код
\`<Marquee lines={["First line", "second line"]} />\`
`;

const meta = {
  title: "Components/Marquee",
  component: Marquee,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  
  args: { lines: ["A good interface is", "like good editing:", "you don’t notice it", "until it breaks"], highlightLast: true },
} satisfies Meta<typeof Marquee>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
