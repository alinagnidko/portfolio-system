import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FilmFrame } from "./FilmFrame";

const description = `
Кадр широкої кіноплівки: темна плашка з міткою сцени.

### Параметри
- \`label\`: мітка зверху.
- \`children\`: вміст.

### Токени
Кольори \`surface\`, \`accent\`; шрифт \`font-mono\`; радіус \`rounded-control\`; відступи 3, 6.

### Коли використовувати
- Так: всередині \`FilmBand\`.
- Ні: для карток поза плівкою.

### Як брати в код
\`\`\`tsx
<FilmBand>
  <FilmFrame label="SCENE 1">…</FilmFrame>
</FilmBand>
\`\`\`
`;

const meta = {
  title: "Components/FilmFrame",
  component: FilmFrame,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: { children: { control: false } },
  args: { label: "SCENE 1", children: <p className="font-serif text-heading text-ink">Frame by frame.</p> },
} satisfies Meta<typeof FilmFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
