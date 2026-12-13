import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ClapperStick } from "./ClapperForm";

const description = `
Планка хлопавки: похилі смуги. Це деталь \`ClapperForm\` і \`WrapCard\`.

### Параметри
- \`lit\`: скільки смуг із початку золоті, від 0 до 11; решта сірі.
- \`flush\`: перша й остання смуги доходять до країв планки.

### Варіанти і стани
\`flush\` вимкнено: смуги зрізані похило, на краях тёмні трикутники. \`flush\` увімкнено: край завжди золотий.

### Токени
Кольори \`accent\`, \`stripe\`, \`surface\`; відступи не потрібні.

### Коли використовувати
- Так: усередині хлопавки.
- Ні: сама по собі, як прикраса.

### Як брати в код
\`\`\`tsx
<ClapperStick lit={11} flush />
\`\`\`
`;

const meta = {
  title: "Components/ClapperStick",
  component: ClapperStick,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: { lit: { control: { type: "range", min: 0, max: 11, step: 1 } }, flush: { control: "boolean" } },
  args: { lit: 5, flush: false },
} satisfies Meta<typeof ClapperStick>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
