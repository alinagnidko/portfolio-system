import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const description = `
Поле форми з підписом: ім'я, пошта, телефон, посилання, повідомлення. Підпис завжди над полем. Параметри та значення за замовчуванням наведені в таблиці під прикладом.

### Варіанти
- Один рядок (за замовчуванням). \`type\` (\`text\`, \`email\`, \`tel\`, \`url\`) змінює клавіатуру на телефоні й перевірку браузера, але не вигляд.
- Багаторядкове (\`multiline\`): чотири рядки, висоту можна розтягнути; \`type\` не діє.
- Ширина: поле займає всю ширину блоку, в якому стоїть.

### Вигляд
- \`box\` (за замовчуванням): окреме поле з рамкою.
- \`board\`: рядок на дошці кінохлопавки (\`ClapperForm\`). Золота рамка показує фокус, \`done\` додає «✓ Take».

### Підказка
\`hint\`: рядок під полем, наприклад про ліміт символів. Зв'язаний із полем через \`aria-describedby\`. Поки є помилка, замість підказки показується текст помилки.

### Автозаповнення та id
- \`autoComplete\`: що браузер може підставити сам (\`name\`, \`email\`, \`tel\`).
- \`id\`: задайте, коли на поле веде посилання зі зведення помилок (\`href="#contact-email"\`). \`id\` має бути єдиним на сторінці. Без нього поле створює його саме.

### Стани
- Default: заливка \`surface\`, межа \`ink-muted\` (контраст із фоном \`canvas\` 6,60:1), приклад тексту \`ink-muted\` (6,89:1).
- Hover: межа \`ink\`; у \`board\` нижня лінія стає \`ink-muted\`.
- Focus: контур \`accent\` з проміжком від поля (контраст із фоном 8,35:1). Межа теж стає \`accent\`, рядок \`board\` трохи світлішає.
- Active (натискання): фон \`board\`. Переходи між станами: 200 мс.
- Заповнене: введений текст \`ink\` (контраст 16,14:1).
- Помилка: межа поля, іконка й текст під полем \`danger\` (текст 6,83:1). Поле має \`aria-invalid\`, а текст помилки зв'язаний із ним через \`aria-describedby\`. Перед текстом є прихований від очей префікс «Error:» (мовою сайту), який читає екранний читач; у \`errorText\` це слово не пишіть.
- Disabled: пунктирна межа без заливки, підпис і значення \`ink-muted\`. Помилка в цьому стані не показується.

### Токени
Кольори \`surface\`, \`ink\`, \`ink-muted\`, \`accent\`, \`danger\`; радіус \`rounded-control\`; шрифт \`font-sans\`; розміри тексту \`text-body\` (підпис і значення) та \`text-caption\` (помилка); відступи 2, 3, 4.

### Коли використовувати
- Так: для короткої відповіді в один рядок, а з \`multiline\` для повідомлення.
- Ні: для вибору зі списку чи прапорця.
- Приклад у порожньому полі (\`placeholder\`) не замінює підпис.
- У тексті помилки напишіть, що виправити.

### Як брати в код
\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField id="contact-email" label="Email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
<FormField label="Message" name="message" multiline required />
<FormField id="contact-email" label="Email" name="email" error errorText="Enter an email address like name@example.com." />
\`\`\`

\`value\` і \`onChange\` можна передати лише з клієнтського компонента.
`;

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    defaultValue: { control: "text" },
    error: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    errorText: { control: "text", table: { defaultValue: { summary: "Check this field." } } },
    disabled: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    label: { control: "text" },
    placeholder: { control: "text" },
    type: {
      control: "select",
      options: ["text", "email", "tel", "url"],
      table: { defaultValue: { summary: "text" } },
    },
    name: { control: "text" },
    id: { control: "text" },
    hint: { control: "text" },
    variant: { control: "select", options: ["box", "board"], table: { defaultValue: { summary: "box" } } },
    done: { control: "boolean" },
    multiline: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    autoComplete: { control: "select", options: ["off", "name", "email", "tel", "url"] },
    required: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    value: { control: false },
    onChange: { control: false },
  },
  args: {
    label: "Email",
    name: "email",
    type: "email",
    id: "contact-email",
    multiline: false,
    hint: "",
    variant: "box",
    done: false,
    autoComplete: "email",
    placeholder: "you@example.com",
    defaultValue: "",
    required: false,
    error: false,
    errorText: "Enter an email address like name@example.com.",
    disabled: false,
  },
  // The key redraws the field when the value changes in Controls.
  render: (args) => <FormField key={args.defaultValue} {...args} />,
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
