import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutCredits } from "./AboutCredits";

const description = `
Навчання, освіта, інструмент і мови, як фінальні титри.

### Параметри
Параметрів немає: тексти задані в самому блоці.

### Варіанти і стани
Широкий екран: роль праворуч, текст ліворуч від середини. Вузький: по центру, один під одним.

### Токени
Кольори \`canvas\`, \`surface\`, \`stage\`, \`ink\`, \`accent\`; відступи блока \`py-section\`, \`px-gutter\`, ширина \`max-w-content\`; клас \`screen-block\` (блок на весь екран від \`breakpoint-nav\`).

### Коли використовувати
- Так: на сторінці «Про мене», один раз. Складається з готових компонентів: \`CreditList\`, \`SectionTitle\`; токен \`container-credits\`.
- Ні: на інших сторінках.

### Як брати в код
\`\`\`tsx
<AboutCredits />
\`\`\`
`;

const meta = {
  title: "Blocks/About credits",
  component: AboutCredits,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // A block of a page has no padding around it and is shown in a frame of its own in Docs.
    bare: true,
    docs: { description: { component: description }, story: { inline: false, iframeHeight: 640 } },
  },
  args: {},
} satisfies Meta<typeof AboutCredits>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
