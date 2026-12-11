import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FilmBand } from "./FilmBand";

const description = `
Широка похила кіноплівка з отворами зверху й знизу. Усередині кадри з будь-яким вмістом.

### Параметри
- \`children\`: кадри плівки.

### Варіанти
- Від \`breakpoint-nav\`: сітка з семи колонок, нахил сильніший. Кадр задає свою ширину класом \`nav:col-span-*\`.
- Вужче: кадри один під одним.

### Токени
Кольори \`board\`, \`surface\`; клас \`film-perforations\`; відступи 4.

### Коли використовувати
- Так: перший екран сторінки «About me».
- Ні: для меню (беріть \`FilmStrip\`). Батьківський блок має ховати те, що виходить за краї (\`overflow-hidden\`).

### Як брати в код
\`\`\`tsx
<FilmBand>
  <div className="nav:col-span-2">…</div>
</FilmBand>
\`\`\`
`;

const frame = "rounded-control bg-surface p-6 font-mono text-body text-ink";

const meta = {
  title: "Components/FilmBand",
  component: FilmBand,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: { children: { control: false } },
  args: {
    children: (
      <>
        <div className={`${frame} nav:col-span-2`}>Scene 1</div>
        <div className={`${frame} nav:col-span-3`}>Photo</div>
        <div className={`${frame} nav:col-span-2`}>Scene 2</div>
      </>
    ),
  },
  decorators: [
    (Story) => (
      <div className="overflow-hidden py-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FilmBand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
