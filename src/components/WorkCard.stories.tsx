import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-example.png";
import { WorkCard } from "./WorkCard";

const description = `
Картка роботи в портфоліо: обкладинка в кадрі кіноплівки, мітка, назва, короткий опис і «View case». Веде на сторінку роботи. Параметри та значення за замовчуванням наведені в таблиці під прикладом.

### Варіанти
- Вигляд один. Мітка \`label\` необовʼязкова. Картка займає всю ширину блоку, в якому стоїть: ширину задає сітка сторінки.
- Обкладинка завжди має пропорцію \`aspect-still\`; картинка іншої форми обрізається по центру.

### Стани
- Default: фон \`surface\`, декоративна рамка \`line\`, назва \`ink\` (контраст 16,14:1), опис \`ink-muted\` (6,89:1).
- Hover: картка трохи піднімається, рамка й назва \`accent\` (назва 8,72:1), обкладинка трохи збільшується.
- Focus (клавіатура): те саме, що hover, і контур \`accent\` з проміжком від картки (контраст із фоном \`canvas\` 8,35:1).
- Якщо в системі ввімкнено зменшення руху, картка не піднімається й обкладинка не збільшується.

### Токени
Кольори \`surface\`, \`line\`, \`accent\`, \`ink\`, \`ink-muted\`; радіус \`rounded-card\`; пропорція \`aspect-still\`; шрифти \`font-serif\` (назва) і \`font-sans\` (опис); розміри тексту \`text-heading\` і \`text-body\`; відступи 2, 4.

### Коли використовувати
- Так: для переліку робіт, кожна веде на свою сторінку.
- Ні: для блоку без переходу або з кількома кнопками всередині, бо вся картка є одним посиланням.
- Опис тримайте коротким: одне-два речення.

### Як брати в код
\`\`\`tsx
import cover from "@/assets/work-cover-example.png";
import { WorkCard } from "@/components/WorkCard";

<WorkCard
  href="/projects/studyspace"
  cover={cover}
  title="StudySpace"
  description="Mobile app for students: schedule, deadlines and study chats in one place."
/>
\`\`\`

Картинки кладіть у \`src/assets\` та імпортуйте: файли з \`public\` у Storybook не видно. На сайті обкладинки кейсів приходять з CMS як адреса з \`public\` (рядок): \`cover\` приймає і імпорт, і такий рядок.
`;

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    title: { control: "text" },
    label: { control: "text" },
    description: { control: "text" },
    href: { control: "text" },
    coverAlt: { control: "text", table: { defaultValue: { summary: "порожній" } } },
    cover: { control: false },
  },
  args: {
    title: "StudySpace",
    label: "Mobile app · Student workspace",
    description: "Mobile app for students: schedule, deadlines and study chats in one place.",
    href: "/projects/studyspace",
    cover,
    coverAlt: "",
  },
  // The card fills its parent, so the example sits in a grid, as it would on a page.
  decorators: [
    (Story) => (
      <div className="grid grid-cols-2 lg:grid-cols-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
