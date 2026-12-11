import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import bucket from "@/assets/about/popcorn-bucket.svg";
import { PopcornStep } from "./PopcornStep";

const description = `
Етап роботи: малюнок попкорну, рукописна фраза й номер із назвою етапу.

### Параметри
- \`image\`: малюнок з \`src/assets\`. Прикраса, для екранного читача порожня.
- \`caption\`: рукописна фраза.
- \`label\`: номер і назва етапу.

### Варіанти
Один вигляд, станів немає.

### Токени
Кольори \`ink\`, \`accent\`; шрифти \`font-hand\`, \`font-mono\`; розмір \`max-w-art\`; відступи 3.

### Коли використовувати
- Так: кроки процесу по порядку, всередині \`ol\`.
- Ні: для розкладу з часом (беріть \`ScheduleRow\`).

### Як брати в код
\`\`\`tsx
<ol>
  <PopcornStep image={bucket} caption="ready to serve!" label="04 · Finished design" />
</ol>
\`\`\`
`;

const meta = {
  title: "Components/PopcornStep",
  component: PopcornStep,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: { image: { control: false } },
  args: { image: bucket, caption: "ready to serve!", label: "04 · Finished design" },
  decorators: [
    (Story) => (
      <ol className="max-w-card">
        <Story />
      </ol>
    ),
  ],
} satisfies Meta<typeof PopcornStep>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
