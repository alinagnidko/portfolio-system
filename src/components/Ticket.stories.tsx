import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Ticket } from "./Ticket";

const description = `
Квиток з контактами та відривним корешком.

### Параметри
\`eyebrow\`, \`name\`, \`rows\` (\`label\`, \`text\`, \`href\`), \`stubLabel\`, \`stubTitle\`, \`stubText\`, \`actionLabel\`, \`actionHref\`. Усі обов'язкові.

### Варіанти і стани
Один варіант. Вужче за \`breakpoint-nav\` корінець переходить униз. Кнопка й посилання мають наведення та фокус. Кнопка корінця власна: маленька кінохлопавка, її планка закривається при наведенні та фокусі, а напис стає \`accent\`; під час натискання вона трохи меншає. Зі зменшенням руху в системі планка й розмір не міняються.

### Токени
\`ink\`, \`canvas\`, \`accent\`, \`curtain\`, \`paper-line\`, \`paper-muted\`; \`text-ticket\`, \`text-copy\`, \`text-body\`, \`text-caption\`; \`rounded-ticket\`, \`rounded-control\`; \`spacing-stub\`, \`spacing-show-time\`, \`container-box-office\`.

### Коли використовувати
Так: блок контактів, один на сторінку. Ні: для карток проєктів.

### Як брати в код
\`<Ticket eyebrow="Admit one" name="Name" rows={rows} stubLabel="Showtime" stubTitle="Today" stubText="open to work" actionLabel="Write an email" actionHref="mailto:name@example.com" />\`
`;

const meta = {
  title: "Components/Ticket",
  component: Ticket,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  
  args: {
    eyebrow: "Admit one · open to work",
    name: "Alina Hnidko",
    rows: [
      { label: "Email", text: "name@example.com", href: "mailto:name@example.com" },
      { label: "Telegram", text: "t.me/alingni", href: "https://t.me/alingni" },
    ],
    stubLabel: "Showtime",
    stubTitle: "Today",
    stubText: "open to full-time UX/UI roles",
    actionLabel: "Write an email",
    actionHref: "mailto:name@example.com",
  },
} satisfies Meta<typeof Ticket>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
