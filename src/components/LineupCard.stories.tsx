import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-example.png";
import { LineupCard } from "./LineupCard";

const description = `
Картка кейсу у вигляді кіноквитка: широка обкладинка, номер, назва, слоган, лінія відриву з вирізами, деталі (Role, Screens, Format) і «Open case». Уся картка є посиланням. Параметри наведені в таблиці під прикладом.

### Варіанти і стани
- Вигляд один; на широкому екрані (від \`breakpoint-nav\`) назва менша й відступи щільніші, щоб картка вміщалась у вікно. \`tagline\`, \`screens\` і \`format\` необовʼязкові: порожній рядок деталей не показується.
- Hover і focus: картка трохи піднімається, рамка \`accent\`, кнопка \`accent-hover\`; з клавіатури ще й контур \`accent\`.
- Active (натискання): картка повертається на місце й трохи меншає, кнопка знову \`accent\`. Переходи: 200 мс.
- Якщо ввімкнено зменшення руху, картка не піднімається.

### Токени
Кольори \`seat\`, \`canvas\`, \`accent\`, \`accent-hover\`, \`ink\`, \`ink-muted\`; радіуси \`rounded-stub\`, \`rounded-control\`; пропорція \`aspect-banner\`; шрифти \`font-display\`, \`font-serif\`, \`font-mono\`, \`font-sans\`.

### Коли використовувати
- Так: на сторінці \`/work\`.
- Ні: для блоку «Now showing» на головній, там \`WorkCard\`.

### Як брати в код
\`\`\`tsx
<LineupCard number={1} title="ToolShare" role="UX/UI, designed solo" cover={cover} href="/work/toolshare" />
\`\`\`
`;

const meta = {
  title: "Components/LineupCard",
  component: LineupCard,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: { cover: { control: false } },
  args: {
    number: 3,
    title: "StudySpace",
    tagline: "Never miss a deadline again.",
    role: "UX/UI, designed solo",
    screens: "Mobile app",
    format: "Student workspace",
    href: "/work/studyspace-student-app",
    cover,
    coverAlt: "",
  },
  decorators: [
    (Story) => (
      <div className="grid grid-cols-1 phone:grid-cols-2 lg:grid-cols-3">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LineupCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
