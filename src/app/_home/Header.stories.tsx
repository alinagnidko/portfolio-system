import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Header } from "./Header";

const description = `
Шапка сайту: назва, меню й кнопка «Book a talk». На широкому екрані після першого екрана замість шапки збоку з'являється кіноплівка з блоками цієї ж сторінки й котушка-повзунок; плівка відкривається натисканням.

### Параметри
- \`path\`: яка це сторінка, \`/\`, \`/about\` або \`/contact\`. На сайті це береться з адреси, у Storybook обирається тут.

### Варіанти і стани
У меню підсвічується сторінка, де ти є: \`/\` це «Opening», \`/about\` це «Backstage», \`/contact\` це «Box office». На вузькому екрані меню відкривається кнопкою й показує квитки. Щоб побачити плівку, прокрутіть вниз на широкому екрані.

### Токени
Кольори \`canvas\`, \`accent\`, \`ink\`; \`spacing-header\`, \`spacing-film\`, \`spacing-peek\`, \`spacing-reel\`; \`breakpoint-nav\`, \`breakpoint-phone\`, \`breakpoint-tiny\`; шрифти \`font-display\`, \`font-mono\`.

### Коли використовувати
- Так: лише в \`src/app/(site)/layout.tsx\`, одна на сайт.
- Ні: на сторінках (вони її не повторюють).

### Як брати в код
\`\`\`tsx
<Header />
\`\`\`
`;

const meta = {
  title: "Layout/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // A block of a page has no padding around it and is shown in a frame of its own in Docs.
    bare: true,
    docs: { description: { component: description }, story: { inline: false, iframeHeight: 640 } },
  },
  argTypes: { path: { control: "select", options: ["/", "/about", "/contact"] } },
  args: { path: "/" },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  // Blocks below the header let the page scroll, so that the side strip can be seen too.
  render: (args) => (
    <>
      <Header {...args} />
      <main>
        <section className="min-h-stage bg-surface p-6 text-ink-muted" data-intro>
          The first screen. Scroll down on a wide screen: the header leaves and the film strip takes over.
        </section>
        {["box-office", "backstage"].map((id) => (
          <section className="screen-block bg-stage p-6 text-ink-muted" id={id} key={id}>
            A block of the page: {id}
          </section>
        ))}
      </main>
    </>
  ),
};
