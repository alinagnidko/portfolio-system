import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Backstage } from "./Backstage";

const description = `
Про мене коротко: фото, текст, освіта, дві ключові цифри й кнопка резюме.

### Параметри
Параметрів немає.

### Варіанти і стани
Широкий екран: фото ліворуч від тексту. Вузький: фото над текстом.

### Токени
Кольори \`canvas\`, \`surface\`, \`stage\`, \`ink\`, \`accent\`; відступи блока \`py-section\`, \`px-gutter\`, ширина \`max-w-content\`; клас \`screen-block\` (блок на весь екран від \`breakpoint-nav\`); \`spacing-photo\`, \`aspect-portrait\`, \`font-display\`.

### Коли використовувати
- Так: на головній, один раз. Повна версія на сторінці «Про мене».
- Ні: для довгих розповідей.

### Як брати в код
\`\`\`tsx
<Backstage />
\`\`\`
`;

const meta = {
  title: "Blocks/Backstage",
  component: Backstage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // A block of a page has no padding around it and is shown in a frame of its own in Docs.
    bare: true,
    docs: { description: { component: description }, story: { inline: false, iframeHeight: 640 } },
  },
  args: {},
} satisfies Meta<typeof Backstage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
