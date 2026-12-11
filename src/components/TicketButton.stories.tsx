import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TicketButton } from "./TicketButton";

const description = `
Кнопка у вигляді квитка з корінцем. Без \`href\` вона вимкнена й пояснює чому.

### Параметри
- \`children\`: текст.
- \`tag\`: напис на корінці.
- \`href\`: адреса.
- \`download\`: \`href\` веде на файл, і кнопка його завантажує.
- \`disabledReason\`: пояснення під вимкненою кнопкою.

### Токени
Кольори \`accent\`, \`accent-hover\`, \`canvas\`, \`surface\`, \`ink-muted\`; шрифти \`font-sans\`, \`font-mono\`; радіус \`rounded-sign\`.

### Коли використовувати
- Так: завантаження файлу на фоні \`surface\`.
- Ні: на іншому фоні (вирізи мають колір \`surface\`) чи для звичайних дій (беріть \`Button\`).

### Як брати в код
\`\`\`tsx
<TicketButton tag="PDF" href="/resume.pdf">Get my résumé</TicketButton>
\`\`\`
`;

const meta = {
  title: "Components/TicketButton",
  component: TicketButton,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: { href: { control: "text" }, download: { control: "boolean" } },
  args: { children: "Get my résumé", tag: "PDF", disabledReason: "The PDF is coming soon.", href: "" },
  decorators: [
    (Story) => (
      <div className="bg-surface p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TicketButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
