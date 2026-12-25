import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const description = `
Кнопка для дії: написати, перейти до розділу, надіслати форму. Великі літери з широким трекінгом, значок кінохлопавки (можна вимкнути) і тонка внутрішня рамка. Параметри та значення за замовчуванням наведені в таблиці під прикладом.

### Варіанти
- \`primary\`, основна: заливка \`accent\`, текст \`canvas\` (контраст 8,35:1).
- \`secondary\`, другорядна: без заливки, межа \`ink-muted\` (контраст із фоном 6,60:1), текст \`ink\` (15,45:1).
- \`action\`, кадр плівки: фон \`accent\`, отвори \`canvas\`, напис на \`ink\`; при наведенні \`accent-hover\`. Лише для «Action!» на кінохлопавці. Розмір і значок не діють.
- \`action-idle\`, той самий кадр, поки форма не заповнена: фон \`board\`, отвори \`paper-muted\`, напис \`ink-muted\`. Натискається.

### Розміри
- \`md\`, звичайний. На екрані, вужчому за \`breakpoint-phone\`, стає компактним: менший текст і без значка.
- \`lg\`, великий.
- \`download\`: \`href\` веде на файл, і кнопка його завантажує.
- \`stretch\`: на екрані, вужчому за \`breakpoint-nav\`, кнопка займає всю ширину flex-колонки. Вимкнено за замовчуванням.

### Стани
- Default: як описано у варіантах. Усередині тонка напівпрозора рамка кольору тексту.
- Hover: \`primary\` міняє заливку на \`accent-hover\` (текст 11,77:1); \`secondary\` фарбує межу й текст в \`accent\` (8,35:1); \`action\` світлішає до \`accent-hover\`; у \`action-idle\` напис стає \`ink\`.
- Focus (клавіатура): ті самі кольори, що й при наведенні, і контур \`accent\` з проміжком від кнопки (контраст із фоном 8,35:1).
- Active (натискання): кнопка трохи меншає (95%); \`secondary\` додає легку заливку \`accent\`, напис \`action-idle\` стає \`accent\`. Зі зменшенням руху в системі розмір не міняється.
- Переходи між станами плавні: 200 мс, \`ease-out\`, лише засобами Tailwind.
- Disabled: пунктирна межа й текст \`ink-muted\` без заливки й без внутрішньої рамки. Кнопка має \`aria-disabled\`, а не атрибут \`disabled\`: вона лишається у фокусі, а натискання й надсилання форми скасовуються. Під нею пояснення, зв'язане через \`aria-describedby\`. Вимкнене посилання показується як кнопка.
- Значок: планка хлопавки за 200 мс піднімається при наведенні та фокусі активної кнопки, якщо в системі не ввімкнено зменшення руху.

Контраст пораховано для фону \`canvas\`.

### Токени
Кольори \`accent\`, \`accent-hover\`, \`canvas\`, \`ink\`, \`ink-muted\`; радіуси \`rounded-control\` (кнопка) і \`rounded-frame\` (внутрішня рамка); відступ рамки \`inset-frame\`; розмір значка \`size-icon\`; шрифти \`font-display\` (кнопка) і \`font-sans\` (пояснення); жирність \`font-medium\`; трекінг \`tracking-label\`; розміри тексту \`text-body\` (кнопка) і \`text-caption\` (пояснення); відступи 2, 3, 4, 6, 8.

### Коли використовувати
- Так: для помітної дії. На одному екрані одна \`primary\`.
- Ні: для посилання всередині тексту чи пунктів меню.
- Вимикайте лише тоді, коли можете пояснити причину в \`disabledReason\`.

### Як брати в код
\`\`\`tsx
import { Button } from "@/components/Button";

<Button href="#box-office">Book a talk</Button>
<Button variant="secondary" size="lg" icon={false}>Resume</Button>
<Button type="submit" disabled disabledReason="Fill in your email first.">Send</Button>
\`\`\`

\`onClick\` можна передати лише з клієнтського компонента.
`;

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    children: { control: "text" },
    variant: {
      control: "select",
      options: ["primary", "secondary", "action", "action-idle"],
      table: { defaultValue: { summary: "primary" } },
    },
    size: {
      control: "select",
      options: ["md", "lg"],
      table: { defaultValue: { summary: "md" } },
    },
    disabled: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    disabledReason: {
      control: "text",
      table: { defaultValue: { summary: "This action is not available yet." } },
    },
    icon: { control: "boolean", table: { defaultValue: { summary: "true" } } },
    stretch: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    href: { control: "text" },
    download: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    type: {
      control: "select",
      options: ["button", "submit"],
      table: { defaultValue: { summary: "button" } },
    },
    onClick: { control: false },
  },
  args: {
    children: "Book a talk",
    variant: "primary",
    size: "md",
    disabled: false,
    disabledReason: "This action is not available yet.",
    icon: true,
    stretch: false,
    download: false,
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
