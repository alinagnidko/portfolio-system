import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FilmPoster } from "./FilmPoster";

const description = `
Постер проєкту: тип, обкладинка з променем прожектора й назвою, опис, авторство. Не посилання.

### Параметри
- \`kind\`, \`title\`, \`text\`, \`credit\`, \`note\`: тексти.
- \`tone\`: колір обкладинки (\`curtain\`, \`gold\`, \`indigo\`).

### Токени
Кольори \`curtain-shade\`, \`poster-gold\`, \`poster-indigo\`, \`surface\`, \`accent\`, \`ink\`, \`ink-muted\`, \`divider\`; пропорція \`aspect-poster\`; клас \`spotlight\`; розмір \`max-w-card\`.

### Коли використовувати
- Так: проєкт без обкладинки й сторінки, всередині \`ul\`.
- Ні: коли є картинка й сторінка кейсу (беріть \`WorkCard\`).

### Як брати в код
\`\`\`tsx
<ul>
  <FilmPoster kind="WEB PLATFORM" title="ToolShare" text="…" credit="…" note="designed solo" tone="gold" />
</ul>
\`\`\`
`;

const meta = {
  title: "Components/FilmPoster",
  component: FilmPoster,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: { tone: { control: "select", options: ["curtain", "gold", "indigo"] } },
  args: { kind: "WEB PLATFORM", title: "ToolShare", text: "Peer-to-peer tool rental", credit: "A study project by Alina Hnidko", note: "designed solo", tone: "gold" },
  decorators: [
    (Story) => (
      <ul className="max-w-card">
        <Story />
      </ul>
    ),
  ],
} satisfies Meta<typeof FilmPoster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
