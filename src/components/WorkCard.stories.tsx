import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-example.png";
import { WorkCard } from "./WorkCard";

const description = `
Картка роботи в портфоліо: тип проєкту, обкладинка, назва, рядки Genre, Role, Credits і кнопка «View case». Веде на сторінку роботи. Параметри та значення за замовчуванням наведені в таблиці під прикладом.

### Варіанти
- Вигляд один. \`label\`, \`role\` і \`credits\` необовʼязкові: без значення рядка немає. Картка займає всю ширину блоку, в якому стоїть: ширину задає сітка сторінки.
- Обкладинка завжди має пропорцію \`aspect-still\`; картинка іншої форми обрізається по центру.

### Стани
- Default: фон \`surface\`, декоративна рамка \`divider\`, назва й значення \`ink\`, назви рядків \`ink-muted\`.
- Hover: картка трохи піднімається, рамка й назва \`accent\` (назва 8,72:1), обкладинка трохи збільшується.
- Active (натискання): картка повертається на місце й трохи меншає, кнопка «View case» стає \`accent-hover\`.
- Переходи: 200 мс (обкладинка 300 мс).
- Focus (клавіатура): те саме, що hover, і контур \`accent\` з проміжком від картки (контраст із фоном \`canvas\` 8,35:1).
- Якщо в системі ввімкнено зменшення руху, картка не піднімається й обкладинка не збільшується.

### Токени
Кольори \`surface\`, \`divider\`, \`accent\`, \`canvas\`, \`ink\`, \`ink-muted\`; пропорція \`aspect-still\`; шрифти \`font-sans\` і \`font-mono\`; розміри тексту \`text-lead\`, \`text-body\`, \`text-caption\`; відступи 2, 3, 4.

### Коли використовувати
- Так: для переліку робіт, кожна веде на свою сторінку.
- Ні: для блоку без переходу або з кількома кнопками всередині, бо вся картка є одним посиланням.
- Значення в рядках тримайте короткими: кілька слів.

### Як брати в код
\`\`\`tsx
import cover from "@/assets/work-cover-example.png";
import { WorkCard } from "@/components/WorkCard";

<WorkCard
  href="/work/studyspace"
  cover={cover}
  title="StudySpace"
  genre="Student study space app"
  role="UX/UI"
  credits="Designed solo"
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
    genre: { control: "text" },
    role: { control: "text" },
    credits: { control: "text" },
    href: { control: "text" },
    coverAlt: { control: "text", table: { defaultValue: { summary: "порожній" } } },
    cover: { control: false },
  },
  args: {
    title: "StudySpace",
    label: "Student workspace",
    genre: "Student study space app",
    role: "UX/UI",
    credits: "Designed solo",
    href: "/work/studyspace",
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
