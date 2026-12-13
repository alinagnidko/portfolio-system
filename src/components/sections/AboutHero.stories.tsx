import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutHero } from "./AboutHero";

const description = `
Перший екран «Про мене»: кіноплівка з іменем, фото із запискою й закликом.

### Параметри
Параметрів немає: тексти задані в самому блоці.

### Варіанти і стани
Широкий екран: три кадри плівки в ряд. Вузький: один під одним. Кнопка резюме завантажує PDF.

### Токени
Кольори \`canvas\`, \`surface\`, \`stage\`, \`ink\`, \`accent\`; відступи блока \`py-section\`, \`px-gutter\`, ширина \`max-w-content\`; клас \`screen-block\` (блок на весь екран від \`breakpoint-nav\`).

### Коли використовувати
- Так: на сторінці «Про мене», один раз. Складається з готових компонентів: \`FilmBand\`, \`FilmFrame\`, \`PinnedNote\`, \`Punchline\`, \`TicketButton\`; токени \`text-name\`, \`aspect-film-photo\`, \`film-perforations\`.
- Ні: на інших сторінках.

### Як брати в код
\`\`\`tsx
<AboutHero />
\`\`\`
`;

const meta = {
  title: "Blocks/About hero",
  component: AboutHero,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // A block of a page has no padding around it and is shown in a frame of its own in Docs.
    bare: true,
    docs: { description: { component: description }, story: { inline: false, iframeHeight: 640 } },
  },
  args: {},
} satisfies Meta<typeof AboutHero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
