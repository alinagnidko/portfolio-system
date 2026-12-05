import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

const description = `
Рамка на місці портрета, поки фото немає.

### Параметри
\`label\`: підпис, за замовчуванням «photo coming soon».

### Варіанти і стани
Один варіант, станів немає.

### Токени
\`board\`, \`accent\`, \`ink-muted\`; \`aspect-portrait\`, \`spacing-photo\`, \`text-caption\`.

### Коли використовувати
Так: тимчасово в Backstage. Ні: коли фото вже є.

### Як брати в код
\`<PhotoPlaceholder />\`
`;

const meta = {
  title: "Components/PhotoPlaceholder",
  component: PhotoPlaceholder,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  
  args: { label: "photo coming soon" },
} satisfies Meta<typeof PhotoPlaceholder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
