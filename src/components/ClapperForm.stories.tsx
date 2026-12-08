import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ClapperForm } from "./ClapperForm";

const description = `
Форма повідомлення у вигляді кінохлопавки.

### Параметри
\`onSend\`: дія після «Action!», отримує значення всіх трьох полів.

### Стани
За кількістю заповнених полів: 0 Waiting, 1 Lights, 2 Camera, 3 Ready. З кожним полем планка опускається, смуги стають золотими, біля поля з'являється «✓ Take». Кнопка «Action!» активна лише в стані Ready. Поле «Contact» рахується, коли в ньому є пошта.

### Токени
\`surface\`, \`stripe\`, \`accent\`, \`ink\`, \`ink-muted\`, \`divider\`, \`curtain\`, \`curtain-shade\`, \`board\`; \`font-mono\`, \`font-display\`; \`container-clapper\`.

### Коли використовувати
Так: одна форма зв'язку на сторінці. Ні: для звичайних форм, там \`FormField\`.

### Як брати в код
\`<ClapperForm onSend={(values) => console.log(values)} />\` лише з клієнтського компонента, якщо передаєте \`onSend\`.
`;

const meta = {
  title: "Components/ClapperForm",
  component: ClapperForm,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
} satisfies Meta<typeof ClapperForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
