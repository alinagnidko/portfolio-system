import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ScheduleRow } from "./ScheduleRow";

const description = `
Рядок розкладу: час, назва й опис.

### Параметри
Усі обов'язкові: \`time\`, \`title\`, \`text\`.

### Варіанти і стани
Один варіант. Вужче за \`breakpoint-nav\` назва й опис переходять під час.

### Токени
\`accent\`, \`ink\`, \`ink-muted\`, \`divider\`; \`text-time\`, \`text-heading\`, \`text-copy\`, \`text-caption\`; \`spacing-show-time\`, \`spacing-show-title\`.

### Коли використовувати
Так: послідовність кроків у блоці Showtimes, всередині \`ol\`. Ні: для карток чи довгих текстів.

### Як брати в код
\`<ol><ScheduleRow time="10:00" title="Research" text="Competitors" /></ol>\`
`;

const meta = {
  title: "Components/ScheduleRow",
  component: ScheduleRow,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  render: (args) => (
    <ol>
      <ScheduleRow {...args} />
    </ol>
  ),
  args: { time: "10:00", title: "Research", text: "Competitors, personas, user needs" },
} satisfies Meta<typeof ScheduleRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
