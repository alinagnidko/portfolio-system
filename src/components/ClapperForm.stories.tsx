import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ClapperForm } from "./ClapperForm";
import { FormField } from "./FormField";

const description = `
Форма у вигляді кінохлопавки: планки, дошка з рядками, лічильник і кнопка. Поля всередині — \`FormField\` з \`variant="board"\`.

### Параметри
\`done\` і \`total\`: скільки полів заповнено і скільки їх усього. \`submitLabel\`, \`pending\`, \`pendingLabel\`, \`pendingReason\`: кнопка. \`action\`, \`onSubmit\`: як у звичайної форми. \`children\`: рядки.

### Стани
Waiting (нічого не заповнено), Lights, Camera, Ready (усе). З кожним полем планка опускається, а смуги стають золотими. Кнопка натискається завжди, щоб форма могла показати помилки; це кадр плівки, який у стані Ready загорається золотом. Поки \`pending\`, кнопка вимкнена. Рух вимикається, коли в системі ввімкнено зменшення руху.

### Токени
\`surface\`, \`stripe\`, \`accent\`, \`ink\`, \`ink-muted\`; \`font-mono\`; \`tracking-brand\`; \`aspect-clap-rise\`. Ширину задає блок навколо, на сайті \`container-clapper\`.

### Коли використовувати
Так: одна форма зв'язку на сторінці. Ні: для звичайних форм.

### Як брати в код
\`\`\`tsx
<ClapperForm done={1} total={3} action={formAction}>
  <FormField variant="board" label="Director" name="name" />
</ClapperForm>
\`\`\`
`;

const meta = {
  title: "Components/ClapperForm",
  component: ClapperForm,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: {
    done: { control: { type: "range", min: 0, max: 3, step: 1 } },
    total: { control: false },
    pending: { control: "boolean" },
    submitLabel: { control: "text" },
    pendingLabel: { control: "text" },
    pendingReason: { control: "text" },
    children: { control: false },
    action: { control: false },
    onSubmit: { control: false },
  },
  args: { done: 0, total: 3, pending: false, submitLabel: "Action!", children: null },
  render: (args) => (
    <div className="max-w-clapper">
      <ClapperForm {...args}>
        <FormField variant="board" label="Director" placeholder="Your name" done={args.done > 0} />
        <FormField variant="board" label="Contact" type="email" placeholder="name@company.com" done={args.done > 1} />
        <FormField variant="board" label="Notes" placeholder="What is the story?" multiline done={args.done > 2} />
      </ClapperForm>
    </div>
  ),
} satisfies Meta<typeof ClapperForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
