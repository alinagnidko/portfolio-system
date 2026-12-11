import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SectionTitle } from "./SectionTitle";

const description = `
Великий заголовок блоку сторінки, рівень h2.

### Параметри
\`children\`: текст (великими літерами робить компонент). \`id\`: для \`aria-labelledby\`, за замовчуванням немає. \`subtitle\`: рядок під заголовком, необов'язковий. \`subtitleFont\`: \`hand\` (за замовчуванням) або \`serif\`.

### Варіанти і стани
Без підзаголовка або з рукописним чи серифним підзаголовком по центру. Станів немає. Розмір плавно змінюється з шириною екрана.

### Токени
\`font-display\`, \`text-title\`, \`font-bold\`, \`ink\`; для підзаголовка \`font-hand\`, \`font-serif\`, \`text-time\`, \`text-lead\`, \`accent\`.

### Коли використовувати
Так: на початку кожного блоку головної. Ні: для імені на першому екрані.

### Як брати в код
\`<SectionTitle id="backstage-title">Backstage</SectionTitle>\`
`;

const meta = {
  title: "Components/SectionTitle",
  component: SectionTitle,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  
  argTypes: { subtitleFont: { control: "select", options: ["hand", "serif"] } },
  args: { children: "Backstage", id: "backstage-title", subtitle: "", subtitleFont: "hand" },
} satisfies Meta<typeof SectionTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
