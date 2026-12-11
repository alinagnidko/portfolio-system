import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cup from "@/assets/about/badge-cup.svg";
import { ClapperCard } from "./ClapperCard";

const description = `
Картка у вигляді хлопавки: смугаста планка, мітка сцени, назва, кругла картинка й рукописний підпис.

### Параметри
- \`scene\`, \`title\`, \`caption\`: тексти картки.
- \`image\`: кругла картинка з \`src/assets\`. Прикраса, для екранного читача порожня.
- \`tilt\`: нахил, \`none\` за замовчуванням.

### Варіанти
\`left\`, \`right\`, \`none\`. Станів немає: картка не клікається.

### Токени
Кольори \`accent\`, \`ink\`, \`surface\`; шрифти \`font-mono\`, \`font-display\`, \`font-hand\`; радіуси \`rounded-control\`, \`rounded-sign\`; розміри \`size-badge\`, \`max-w-card\`; тінь \`drop-shadow-card\`; клас \`clapper-stripes-paper\`.

### Коли використовувати
- Так: короткий особистий факт, кілька карток у ряд.
- Ні: для проєктів чи посилань.

### Як брати в код
\`\`\`tsx
<ClapperCard scene="SCENE 1" title="Nevermore" image={castle} caption="Romania" tilt="left" />
\`\`\`
`;

const meta = {
  title: "Components/ClapperCard",
  component: ClapperCard,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: {
    tilt: { control: "select", options: ["left", "right", "none"] },
    image: { control: false },
  },
  args: {
    scene: "SCENE 3 · FLASHBACK",
    title: "Based on a true story",
    caption: "coffee orders taught me what people need",
    image: cup,
    tilt: "none",
  },
} satisfies Meta<typeof ClapperCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
