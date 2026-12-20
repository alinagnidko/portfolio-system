@AGENTS.md

# portfolio-system

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` оновлює тільки GitHub: автодеплой не підключено. Сайт публікується вручну через Vercel CLI.
- Перед пушем і перед деплоєм питай мене.
- Якщо скіл `vercel` каже, що пуш у `main` публікує сайт, правильним вважай цей розділ. Решта правил скіла діє.

## Токени

заповнимо далі

## Компоненти

Лежать у `src/components`, у кожного є сторінка в Storybook: `Button`, `ClapperCard`, `ClapperForm`, `ContactList`, `CreditList`, `FilmBand`, `FilmFrame`, `FilmPoster`, `FilmStrip`, `Footer`, `FormField`, `LineupCard`, `Marquee`, `Navigation`, `PhotoPlaceholder`, `PinnedNote`, `PopcornStep`, `Punchline`, `ScheduleRow`, `SectionTitle`, `TextLink`, `Ticket`, `TicketButton`, `TravelTicket`, `WorkCard`, `WrapCard`.

Секції сторінок `/about` і `/contact` лежать у `src/components/sections`, секції головної — у `src/app/_home`.

`FormField` — єдине текстове поле для форм, нового не створюй: один рядок або `multiline` для повідомлення, `autoComplete`, вигляд `board` для хлопавки, підказка `hint` під полем, власний `id` для посилань зі зведення помилок, прихований префікс «Error:» перед текстом помилки. Форма заявки відкривається вікном поверх сторінки з кнопки на квитку (`BoxOffice.tsx`), сама форма — `src/app/_home/ContactForm.tsx`: див. розділ «Форма заявки». Вона намальована як кінохлопавка: `ClapperForm` дає планки, дошку й кнопку, а поля — той самий `FormField` з `variant="board"`.

## Форма заявки

- Форма: `src/app/_home/ContactForm.tsx`. Тексти й ліміт: `src/app/_home/contact-form.ts`.
- Серверна функція (Server Action): `sendMessage` у `src/app/_home/actions.ts`. Вона перевіряє поля й пастку для ботів і надсилає лист через Resend (`resend.emails.send()`) на пошту зі змінної `CONTACT_EMAIL` (якщо її немає — з `contacts.ts`); відповідь іде відвідувачу (`replyTo`).
- Ключ у змінній `RESEND_API_KEY`: локально в `.env.local`, на сайті в налаштуваннях Vercel. У код і в чат ключ не пишемо.
- `CONTACT_EMAIL` задана там само, де й ключ: у `.env.local` і на Vercel.
- Файли `.env*` не відкриваємо й не читаємо.
- Скрипт `dev` запускає Next із `--use-system-ca`: без сертифікатів Windows Node на цьому компʼютері не зʼєднується з Resend (`UNABLE_TO_VERIFY_LEAF_SIGNATURE`).

## Сторінка кейсу

Текст кейсу пишеться в Keystatic звичайним Markdown, а `src/app/_work/CaseText.tsx` сам розкладає його за формою:

- заголовок H2 без тексту під ним — слоган у золотій рамці; H2 з текстом — «Scene 01», «Scene 02»…;
- абзаци поспіль, що починаються жирним, — картки в ряд;
- картинки поспіль — галерея: вузькі телефонні екрани в ряд, довгі скриншоти у вікнах із прокруткою; alt картинки стає підписом;
- один портрет, а після нього картки — портрет збоку;
- абзац «01 Home, 02 …» — маршрут; список «Main: #407D76» — зразки кольорів.

## CMS (Keystatic)

- Режим локальний (`storage: { kind: "local" }`), GitHub підключимо пізніше. Адмінка: `/keystatic`, англійською.
- Конфіг: `keystatic.config.ts` у корені. Колекція `work` («Work»): поля `title` (разом зі `slug`, який вписується вручну: лише `a-z`, цифри й дефіс), `role`, `year`, `order`, `tags`, `shortDescription`, `cover`, `coverAlt`, `draft`, `ogImage`, `caseText` (`fields.markdoc`).
- Кейси: `src/content/work/<slug>.md` (поля у frontmatter, текст кейсу — після нього).
- Картинки кейсів: `public/images/work/<slug>/`; теку зі slug Keystatic додає сам, тому `{slug}` у шляху не пишемо. На сайті вони доступні як `/images/work/<slug>/...`.
- Код адмінки: `src/app/(admin)/keystatic` і маршрут `src/app/api/keystatic/[...params]/route.ts`.

## Правила

- Шапка і футер — лише в `src/app/(site)/layout.tsx`, сторінки їх не повторюють.
- Сайт і адмінка мають окремі кореневі layout через route groups: `src/app/(site)` (сторінки сайту, адреси без змін) і `src/app/(admin)` (Keystatic на весь екран, без шапки, футера й фону сайту). Нові сторінки сайту клади в `(site)`.

## Посилання

- План сайту: [Portfolio_Website_Plan_Draft.md](Portfolio_Website_Plan_Draft.md)
- Спільне для всіх сторінок (шапка й футер): [docs/layout.md](docs/layout.md)
