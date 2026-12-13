import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BoxOffice } from "./BoxOffice";

const description = `
Контакти квитком. Кнопка «Write a message» відкриває вікно з формою-хлопавкою. У Storybook лист нікуди не надсилається. Цей блок стоїть на головній, на «Про мене» й на «Контактах».

### Параметри
- \`id\`: адреса блока, \`box-office\` за замовчуванням.
- \`subtitle\`: підзаголовок під назвою.
- \`alone\`: блок є всією сторінкою і займає екран під шапкою.
- \`children\`: що стоїть під квитком.

### Варіанти і стани
Широкий екран: квиток із корінцем. Вузький: корінець під рядками. Вікно закривається кнопкою «Close» або кліком поза ним.

### Токени
Кольори \`canvas\`, \`surface\`, \`stage\`, \`ink\`, \`accent\`; відступи блока \`py-section\`, \`px-gutter\`, ширина \`max-w-content\`; клас \`screen-block\` (блок на весь екран від \`breakpoint-nav\`); \`container-box-office\`, \`rounded-ticket\`, \`paper\`.

### Коли використовувати
- Так: єдиний блок контактів сайту.
- Ні: окремий варіант під кожну сторінку (міняйте параметри).

### Як брати в код
\`\`\`tsx
<BoxOffice />
<BoxOffice id="ticket" subtitle="I solemnly swear I’m up to good design." />
\`\`\`
`;

const meta = {
  title: "Blocks/Box office",
  component: BoxOffice,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // A block of a page has no padding around it and is shown in a frame of its own in Docs.
    bare: true,
    docs: { description: { component: description }, story: { inline: false, iframeHeight: 640 } },
  },
  argTypes: {
    subtitle: { control: "text" },
    alone: { control: "boolean" },
    children: { control: false },
  },
  args: { id: "box-office", subtitle: "", alone: false },
} satisfies Meta<typeof BoxOffice>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
