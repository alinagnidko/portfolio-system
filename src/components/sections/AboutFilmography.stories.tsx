import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutFilmography } from "./AboutFilmography";

const description = `
Три проєкти постерами. Кожен постер веде на сторінку свого кейсу.

### Параметри
Параметрів немає: тексти задані в самому блоці.

### Варіанти і стани
Широкий екран: чотири постери в ряд. Вузький: один під одним.

### Токени
Кольори \`canvas\`, \`surface\`, \`stage\`, \`ink\`, \`accent\`; відступи блока \`py-section\`, \`px-gutter\`, ширина \`max-w-content\`; клас \`screen-block\` (блок на весь екран від \`breakpoint-nav\`).

### Коли використовувати
- Так: на сторінці «Про мене», один раз. Складається з готових компонентів: \`FilmPoster\`, \`SectionTitle\`; токени \`poster-gold\`, \`poster-indigo\`, \`aspect-poster\`, клас \`spotlight\`.
- Ні: на інших сторінках.

### Як брати в код
\`\`\`tsx
<AboutFilmography />
\`\`\`
`;

const meta = {
  title: "Blocks/About filmography",
  component: AboutFilmography,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // A block of a page has no padding around it and is shown in a frame of its own in Docs.
    bare: true,
    docs: { description: { component: description }, story: { inline: false, iframeHeight: 640 } },
  },
  args: {},
} satisfies Meta<typeof AboutFilmography>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
