import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactList } from "./ContactList";

const description = `
Список каналів зв'язку: назва, адреса й стрілка. Увесь рядок є посиланням.

### Параметри
- \`items\`: масив з \`label\`, \`text\` і \`href\`.

### Стани
Hover: адреса стає \`accent\`, стрілка зсувається. Focus: контур \`accent\`.

### Токени
Кольори \`ink\`, \`accent\`, \`divider\`; шрифти \`font-mono\`, \`font-sans\`; розміри тексту \`text-caption\`, \`text-copy\`; радіус \`rounded-control\`; відступи 2, 3, 4.

### Коли використовувати
- Так: контакти на темному фоні.
- Ні: на квитку (там власні рядки \`Ticket\`).

### Як брати в код
\`\`\`tsx
<ContactList items={[{ label: "Email", text: "name@example.com", href: "mailto:name@example.com" }]} />
\`\`\`
`;

const meta = {
  title: "Components/ContactList",
  component: ContactList,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  args: {
    items: [
      { label: "Email", text: "name@example.com", href: "mailto:name@example.com" },
      { label: "Telegram", text: "t.me/name", href: "https://t.me/name" },
    ],
  },
  decorators: [
    (Story) => (
      <div className="max-w-card">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ContactList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
