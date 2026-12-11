import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PinnedNote } from "./PinnedNote";

const description = `
Маленька рукописна записка на скотчі, наприклад поверх фото.

### Параметри
- \`text\`: перший рядок.
- \`accent\`: другий рядок, червоним.

### Токени
Кольори \`paper-line\`, \`canvas\`, \`curtain\`, \`accent\`; шрифт \`font-hand\`; радіус \`rounded-frame\`; тінь \`drop-shadow-card\`.

### Коли використовувати
- Так: одна коротка примітка на картинці. Місце задає батьківський блок.
- Ні: для довгого тексту чи посилань.

### Як брати в код
\`\`\`tsx
<PinnedNote text="saved for" accent="your team" />
\`\`\`
`;

const meta = {
  title: "Components/PinnedNote",
  component: PinnedNote,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  args: { text: "saved for", accent: "your team" },
} satisfies Meta<typeof PinnedNote>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
