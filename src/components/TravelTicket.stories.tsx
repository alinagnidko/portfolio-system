import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TravelTicket } from "./TravelTicket";

const description = `
Маленький паперовий квиток на скотчі: місце й рукописна примітка.

### Параметри
- \`place\`: місце, великими літерами його робить компонент.
- \`note\`: примітка.
- \`tilt\`: нахил, \`right\` за замовчуванням.

### Варіанти
\`left\`, \`right\`. Станів немає: квиток не клікається.

### Токени
Кольори \`ink\`, \`canvas\`, \`curtain\`, \`paper-line\`; шрифти \`font-display\`, \`font-hand\`; радіус \`rounded-sign\`; тінь \`drop-shadow-card\`; відступи 4, 6.

### Коли використовувати
- Так: список місць чи планів, всередині \`ul\`.
- Ні: для контактів (беріть \`Ticket\`). Вирізи кольору \`canvas\`, тому ставте квиток на фон \`canvas\`.

### Як брати в код
\`\`\`tsx
<ul>
  <TravelTicket place="Paris" note="2027" tilt="left" />
</ul>
\`\`\`
`;

const meta = {
  title: "Components/TravelTicket",
  component: TravelTicket,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: { tilt: { control: "select", options: ["left", "right"] } },
  args: { place: "London", note: "Harry Potter studio tour", tilt: "right" },
  decorators: [
    (Story) => (
      <ul className="max-w-card p-4">
        <Story />
      </ul>
    ),
  ],
} satisfies Meta<typeof TravelTicket>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
