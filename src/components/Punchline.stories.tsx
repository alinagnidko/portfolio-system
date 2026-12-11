import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import rocket from "@/assets/about/rocket.svg";
import { Punchline } from "./Punchline";

const description = `
Фраза з виправленням від руки: одне слово закреслене, над ним нове. Екранний читач чує вже виправлену фразу.

### Параметри
- \`before\`, \`struck\`, \`after\`: частини фрази.
- \`replacement\`: рукописне слово.
- \`image\`: прикраса праворуч, необов'язкова.

### Токени
Кольори \`ink\`, \`ink-muted\`, \`accent\`; шрифти \`font-hand\`, \`font-serif\`; розмір \`max-w-badge\`.

### Коли використовувати
- Так: один жарт на сторінку.
- Ні: для звичайного тексту.

### Як брати в код
\`\`\`tsx
<Punchline before="To" struck="infinity" replacement="usability" after="and beyond!" />
\`\`\`
`;

const meta = {
  title: "Components/Punchline",
  component: Punchline,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: { image: { control: false } },
  args: { before: "To", struck: "infinity", replacement: "usability", after: "and beyond!", image: rocket },
  decorators: [
    (Story) => (
      <div className="max-w-card">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Punchline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
