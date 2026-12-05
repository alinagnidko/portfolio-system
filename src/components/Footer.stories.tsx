import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Footer } from "./Footer";

const description = `
Футер сторінки у вигляді фінальних титрів.

### Параметри
\`title\` (за замовчуванням «The end»), \`credit\`, \`links\` (\`text\`, \`href\`), \`year\`.

### Варіанти і стани
З кнопкою «Back to top» або без. Посилання й кнопка мають наведення та фокус.

### Токени
\`surface\`, \`accent\`, \`ink-muted\`; \`text-ticket\`, \`text-caption\`, \`tracking-label\`.

### Коли використовувати
Так: один раз у кінці сторінки.

### Як брати в код
\`<Footer credit="Designed by Name" links={links} year={2026} />\`
`;

const meta = {
  title: "Components/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  
  args: {
    title: "The end",
    credit: "Designed and directed by Alina Hnidko",
    links: [{ text: "behance.net/eb38b26f", href: "https://www.behance.net/eb38b26f" }],
    topHref: "#top",
    year: 2026,
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
