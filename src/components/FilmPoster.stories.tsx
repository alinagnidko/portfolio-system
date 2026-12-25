import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import photo from "@/assets/posters/toolshare.png";
import { FilmPoster } from "./FilmPoster";

const description = `
Постер проєкту: тип, обкладинка з променем прожектора й назвою, опис, авторство. З \`href\` весь постер є посиланням, а портрет трохи наближається під курсором.

### Параметри
- \`kind\`, \`title\`, \`text\`, \`credit\`, \`note\`: тексти.
- \`href\`: адреса сторінки кейсу, необовʼязкова.
- \`tone\`: колір обкладинки (\`curtain\`, \`gold\`, \`indigo\`).

### Токени
Кольори \`curtain-shade\`, \`poster-gold\`, \`poster-indigo\`, \`surface\`, \`accent\`, \`ink\`, \`ink-muted\`, \`divider\`; пропорція \`aspect-poster\`; клас \`spotlight\`; розмір \`max-w-poster-card\`.

### Коли використовувати
- Так: проєкт у вигляді афіші з портретом героя кейсу (\`photo\`) або лише з кольором, всередині \`ul\`.
- Ні: коли є обкладинка кейсу з екранами (беріть \`WorkCard\`).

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
  argTypes: { tone: { control: "select", options: ["curtain", "gold", "indigo"] }, photo: { control: "boolean", mapping: { true: photo, false: undefined } } },
  args: { kind: "WEB PLATFORM", title: "ToolShare", text: "Peer-to-peer tool rental", credit: "A study project by Alina Hnidko", note: "designed solo", tone: "gold", photo },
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
