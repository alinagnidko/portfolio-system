import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutProcess } from "./AboutProcess";

const description = `
Чотири етапи роботи з малюнками попкорну.

### Параметри
Параметрів немає: тексти задані в самому блоці.

### Варіанти і стани
Широкий екран: чотири етапи в ряд зі стрілками між ними. Вузький: по два в ряд.

### Токени
Кольори \`canvas\`, \`surface\`, \`stage\`, \`ink\`, \`accent\`; відступи блока \`py-section\`, \`px-gutter\`, ширина \`max-w-content\`; клас \`screen-block\` (блок на весь екран від \`breakpoint-nav\`).

### Коли використовувати
- Так: на сторінці «Про мене», один раз. Складається з готових компонентів: \`PopcornStep\`, \`SectionTitle\`; токени \`spacing-art\`, \`font-hand\`.
- Ні: на інших сторінках.

### Як брати в код
\`\`\`tsx
<AboutProcess />
\`\`\`
`;

const meta = {
  title: "Blocks/About how I work",
  component: AboutProcess,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // A block of a page has no padding around it and is shown in a frame of its own in Docs.
    bare: true,
    docs: { description: { component: description }, story: { inline: false, iframeHeight: 640 } },
  },
  args: {},
} satisfies Meta<typeof AboutProcess>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
