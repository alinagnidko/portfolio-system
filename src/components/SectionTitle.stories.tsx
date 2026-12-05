import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SectionTitle } from "./SectionTitle";

const description = `
Великий заголовок блоку сторінки, рівень h2.

### Параметри
\`children\`: текст (великими літерами робить компонент). \`id\`: для \`aria-labelledby\`, за замовчуванням немає.

### Варіанти і стани
Один варіант, станів немає. Розмір плавно змінюється з шириною екрана.

### Токени
\`font-display\`, \`text-title\`, \`font-bold\`, \`ink\`.

### Коли використовувати
Так: на початку кожного блоку головної. Ні: для імені на першому екрані та для підзаголовків.

### Як брати в код
\`<SectionTitle id="backstage-title">Backstage</SectionTitle>\`
`;

const meta = {
  title: "Components/SectionTitle",
  component: SectionTitle,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  
  args: { children: "Backstage", id: "backstage-title" },
} satisfies Meta<typeof SectionTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
