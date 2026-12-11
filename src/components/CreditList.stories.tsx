import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CreditList } from "./CreditList";

const description = `
Список у вигляді фінальних титрів: роль і текст.

### Параметри
- \`items\`: масив з \`role\` і \`lines\`.

### Токени
Кольори \`accent\`, \`ink\`; шрифти \`font-mono\`, \`font-sans\`; розмір \`max-w-credits\`; відступи 2, 8.

### Коли використовувати
- Так: освіта, інструменти, мови.
- Ні: для посилань чи розкладу (\`ScheduleRow\`).

### Як брати в код
\`\`\`tsx
<CreditList items={[{ role: "Main tool", lines: ["Figma"] }]} />
\`\`\`
`;

const meta = {
  title: "Components/CreditList",
  component: CreditList,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  args: { items: [{ role: "Main tool", lines: ["Figma"] }, { role: "Languages", lines: ["Ukrainian, Russian — native", "English, Bulgarian — elementary"] }] },
} satisfies Meta<typeof CreditList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
