import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const description = `
Меню сайту з переходами до розділів. Параметри та значення за замовчуванням наведені в таблиці під прикладом.

### Варіанти
Вигляд залежить від ширини екрана, межа задана токеном \`breakpoint-nav\`.
- Широкий екран: пункти в один ряд, великі літери з широким трекінгом.
- Вузький екран: кнопка меню. Відкрите меню лежить поверх сторінки й не зсуває її: пункти-квитки з круглими вирізами, пунктирним корінцем і номером сцени. Меню плавно опускається, квитки з’являються один за одним, а три риски на кнопці перетворюються на хрестик. Якщо в системі ввімкнено зменшення руху, анімації вимкнені.

### Стани пункту
| Стан | Широкий екран | Вузький екран |
| --- | --- | --- |
| Default | текст \`ink\` (контраст 15,45:1) | рамка \`accent\`, текст \`ink\` (16,14:1), номер \`accent\` (8,72:1) |
| Hover | текст і лінія під ним \`accent\` (8,35:1) | квиток трохи піднімається, заливка \`ink\`, текст \`canvas\` (15,45:1), номер \`curtain\` (6,13:1) |
| Focus | контур \`accent\` (8,35:1) | контур \`accent\` (8,72:1) |
| Активний | текст \`accent\` і постійна лінія під ним | заливка \`accent\`, текст \`canvas\` (8,35:1) |

Активний пункт має \`aria-current\`.

### Кнопка меню і закриття
- Кнопка-квиток: рамка з вирізами й три риски \`accent\`; при наведенні легка заливка \`accent\`; має \`aria-expanded\`.
- Меню закривається клавішею Escape (фокус повертається на кнопку), повторним натисканням кнопки, вибором пункту (обраний квиток спершу на мить лишається підсвіченим), натисканням поза меню, переходом фокуса на сторінку та розширенням екрана.

### Токени
Кольори \`canvas\`, \`surface\`, \`ink\`, \`accent\`, \`curtain\`; радіус \`rounded-control\`; брейкпоінт \`breakpoint-nav\`; шрифти \`font-display\`, \`font-serif\`, \`font-mono\`; трекінг \`tracking-label\`; жирність \`font-medium\`; вирізи \`ticket-notches\`, \`ticket-notches-small\` і затримка \`ticket-delay\`; розміри квитків і кнопки \`h-ticket\`, \`h-ticket-stub\`, \`h-burger\`, \`h-burger-tall\`, \`w-burger-width\`, \`w-burger-line\`, \`burger-gap\`; тінь \`shadow-menu\`; анімація \`animate-ticket\`; розміри тексту \`text-body\`, \`text-lead\`, \`text-caption\`; відступи 2, 3, 4, 6.

### Коли використовувати
- Так: головне меню в шапці сайту, одне на сторінку.
- Ні: для переліку дій (беріть кнопку) чи посилань усередині тексту.
- Батьківський блок (зазвичай шапка) має клас \`relative\` і займає всю ширину: відкрите меню лягає під ним і бере його ширину.

### Як брати в код
\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation activeHref="/#showtimes" />
<Navigation items={[{ label: "Work", href: "/work" }]} activeHref="/work" />
\`\`\`
`;

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    activeHref: {
      control: "select",
      options: ["", "/#now-showing", "/#showtimes", "/#backstage", "/#resume", "/#box-office"],
    },
    items: { control: false },
  },
  args: { activeHref: "/#now-showing" },
  // Text under the menu shows that the open menu covers the page and does not push it down.
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-6 font-sans text-body text-ink-muted">
        <div className="relative flex justify-end nav:justify-center">
          <Story />
        </div>
        <p>Page content under the menu. It stays in place when the menu opens.</p>
      </div>
    ),
  ],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
