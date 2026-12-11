import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { WrapCard } from "./WrapCard";

const description = `
Хлопавка, що захлопується: «кадр знято». Показується замість форми після успішного надсилання.

### Параметри
- \`message\`: що сталося, звичайними словами.
- \`label\`, \`title\`, \`note\`: мітка, великий напис і рукописний рядок.

### Стани
Один вигляд. Верхня планка захлопується один раз; якщо в системі ввімкнено зменшення руху, вона одразу закрита.

### Токени
Кольори \`accent\`, \`ink\`, \`ink-muted\`, \`surface\`; шрифти \`font-mono\`, \`font-display\`, \`font-hand\`; класи \`clapper-stripes\`, \`clapper-stripes-flip\`; анімація \`animate-clap\`; розмір \`max-w-tagline\`; відступи 3, 6.

### Коли використовувати
- Так: підтвердження, що повідомлення надіслано. Ставте всередину блоку з \`role="status"\`.
- Ні: для помилок.

### Як брати в код
\`\`\`tsx
<WrapCard message="Thank you! Your message has been sent." />
\`\`\`
`;

const meta = {
  title: "Components/WrapCard",
  component: WrapCard,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  args: {
    message: "Thank you! Your message has been sent.",
    label: "Scene 3 / 3 · Wrapped",
    title: "That’s a wrap!",
    note: "talk soon",
  },
} satisfies Meta<typeof WrapCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
