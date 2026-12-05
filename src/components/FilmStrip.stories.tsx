import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FilmStrip } from "./FilmStrip";

const description = `
Меню у вигляді вертикальної кіноплівки з перфорацією. Показує, де зараз відвідувач.

### Параметри
\`items\`: кадри (\`label\`, \`href\`). \`activeHref\`: поточний розділ, за замовчуванням немає. \`offset\`: зсув перфорації, за замовчуванням \`0\`.

### Варіанти і стани
Кадр: звичайний, наведення, фокус, поточний (\`accent\`), неактивний без \`href\` (пунктир і «soon»).

### Токени
\`surface\`, \`board\`, \`line\`, \`accent\`, \`canvas\`, \`ink\`, \`ink-muted\`; \`spacing-film\`, \`rounded-sign\`, \`film-holes\`; \`text-body\`, \`text-caption\`.

### Коли використовувати
Так: на широкому екрані, після першого екрана. Ні: на вузькому, там є меню \`Navigation\`.

### Як брати в код
\`<FilmStrip items={[{ label: "Showtimes", href: "#showtimes" }]} activeHref="#showtimes" />\`
`;

const meta = {
  title: "Components/FilmStrip",
  component: FilmStrip,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  render: (args) => (
    <div className="h-stage">
      <FilmStrip {...args} />
    </div>
  ),
  args: {
    items: [
      { label: "Now showing" },
      { label: "Showtimes", href: "#showtimes" },
      { label: "Backstage", href: "#backstage" },
      { label: "Box office", href: "#box-office" },
    ],
    activeHref: "#showtimes",
    offset: 0,
  },
} satisfies Meta<typeof FilmStrip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
