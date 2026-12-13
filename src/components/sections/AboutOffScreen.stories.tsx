import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutOffScreen } from "./AboutOffScreen";

const description = `
Три факти хлопавками й місця, де ще хочеться побувати, квитками на маршруті.

### Параметри
Параметрів немає: тексти задані в самому блоці.

### Варіанти і стани
Широкий екран: три хлопавки в ряд, маршрут із літачком над квитками. Вузький: один під одним.

### Токени
Кольори \`canvas\`, \`surface\`, \`stage\`, \`ink\`, \`accent\`; відступи блока \`py-section\`, \`px-gutter\`, ширина \`max-w-content\`; клас \`screen-block\` (блок на весь екран від \`breakpoint-nav\`).

### Коли використовувати
- Так: на сторінці «Про мене», один раз. Складається з готових компонентів: \`ClapperCard\`, \`TravelTicket\`, \`SectionTitle\`; токени \`container-card\`, \`spacing-badge\`, \`drop-shadow-card\`.
- Ні: на інших сторінках.

### Як брати в код
\`\`\`tsx
<AboutOffScreen />
\`\`\`
`;

const meta = {
  title: "Blocks/About off screen",
  component: AboutOffScreen,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // A block of a page has no padding around it and is shown in a frame of its own in Docs.
    bare: true,
    docs: { description: { component: description }, story: { inline: false, iframeHeight: 640 } },
  },
  args: {},
} satisfies Meta<typeof AboutOffScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
