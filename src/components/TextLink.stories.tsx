import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextLink } from "./TextLink";

const description = `
Текстове посилання для контактів. Колір тексту й розмір бере від батьківського елемента.

### Параметри
\`children\`: видимий текст. \`href\`: адреса. \`surface\`: \`dark\` (за замовчуванням) або \`paper\`.

### Варіанти і стани
\`dark\`: наведення й фокус \`accent\`. \`paper\`: наведення й фокус \`curtain\`.

### Токени
\`accent\`, \`curtain\`, \`rounded-control\`.

### Коли використовувати
Так: адреси в квитку й футері. Ні: для головної дії, для неї є \`Button\`.

### Як брати в код
\`<TextLink href="mailto:name@example.com" surface="paper">name@example.com</TextLink>\`
`;

const meta = {
  title: "Components/TextLink",
  component: TextLink,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: { surface: { control: "select", options: ["dark", "paper"] } },
  // The paper variant is shown on the colour of the ticket.
  render: (args) => (
    <p className={`p-4 text-body ${args.surface === "paper" ? "bg-ink text-canvas" : "text-ink-muted"}`}>
      <TextLink {...args} />
    </p>
  ),
  args: { children: "t.me/alingni", href: "https://t.me/alingni", surface: "dark" },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
