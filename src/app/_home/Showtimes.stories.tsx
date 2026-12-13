import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Showtimes } from "./Showtimes";

const description = `
Як я працюю: процес дизайну як розклад «сеансів», п'ять рядків із часом, назвою й описом.

### Параметри
Параметрів немає.

### Варіанти і стани
Один вигляд. Від \`breakpoint-nav\` блок займає весь екран.

### Токени
Кольори \`canvas\`, \`surface\`, \`stage\`, \`ink\`, \`accent\`; відступи блока \`py-section\`, \`px-gutter\`, ширина \`max-w-content\`; клас \`screen-block\` (блок на весь екран від \`breakpoint-nav\`); \`divider\` для ліній між рядками.

### Коли використовувати
- Так: на головній, один раз.
- Ні: для списку проєктів.

### Як брати в код
\`\`\`tsx
<Showtimes />
\`\`\`
`;

const meta = {
  title: "Blocks/Showtimes",
  component: Showtimes,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // A block of a page has no padding around it and is shown in a frame of its own in Docs.
    bare: true,
    docs: { description: { component: description }, story: { inline: false, iframeHeight: 640 } },
  },
  args: {},
} satisfies Meta<typeof Showtimes>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
