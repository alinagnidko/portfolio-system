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

Лежать у `src/components`, у кожного є сторінка в Storybook: `Button`, `ClapperCard`, `ClapperForm`, `ContactList`, `CreditList`, `FilmBand`, `FilmFrame`, `FilmPoster`, `FilmStrip`, `Footer`, `FormField`, `Marquee`, `Navigation`, `PhotoPlaceholder`, `PinnedNote`, `PopcornStep`, `Punchline`, `ScheduleRow`, `SectionTitle`, `TextLink`, `Ticket`, `TicketButton`, `TravelTicket`, `WorkCard`, `WrapCard`.

Секції сторінок `/about` і `/contact` лежать у `src/components/sections`, секції головної — у `src/app/_home`.

`FormField` — єдине текстове поле для форм, нового не створюй: один рядок або `multiline` для повідомлення, `autoComplete`, вигляд `board` для хлопавки, підказка `hint` під полем, власний `id` для посилань зі зведення помилок, прихований префікс «Error:» перед текстом помилки. Форма заявки відкривається вікном поверх сторінки з кнопки на квитку (`BoxOffice.tsx`), сама форма — `src/app/_home/ContactForm.tsx`: див. розділ «Форма заявки». Вона намальована як кінохлопавка: `ClapperForm` дає планки, дошку й кнопку, а поля — той самий `FormField` з `variant="board"`.

## Форма заявки

- Форма: `src/app/_home/ContactForm.tsx`. Тексти й ліміт: `src/app/_home/contact-form.ts`.
- Серверна функція (Server Action): `sendMessage` у `src/app/_home/actions.ts`. Вона перевіряє поля й пастку для ботів і надсилає лист через Resend (`resend.emails.send()`) на пошту зі змінної `CONTACT_EMAIL` (якщо її немає — з `contacts.ts`); відповідь іде відвідувачу (`replyTo`).
- Ключ у змінній `RESEND_API_KEY`: локально в `.env.local`, на сайті в налаштуваннях Vercel. У код і в чат ключ не пишемо.
- `CONTACT_EMAIL` задана там само, де й ключ: у `.env.local` і на Vercel.
- Файли `.env*` не відкриваємо й не читаємо.
- Скрипт `dev` запускає Next із `--use-system-ca`: без сертифікатів Windows Node на цьому компʼютері не зʼєднується з Resend (`UNABLE_TO_VERIFY_LEAF_SIGNATURE`).

## Правила

- Шапка і футер — лише в `src/app/layout.tsx`, сторінки їх не повторюють.

## Посилання

- План сайту: [Portfolio_Website_Plan_Draft.md](Portfolio_Website_Plan_Draft.md)
- Спільне для всіх сторінок (шапка й футер): [docs/layout.md](docs/layout.md)
