@AGENTS.md

# portfolio-system

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- GSAP (`gsap`, `@gsap/react`) — для анімацій

## Анімації

- Для нових анімацій (поява блоків при скролі, послідовна поява карток тощо) використовуємо GSAP; інших бібліотек анімацій не додаємо.
- `gsap`, `ScrollTrigger` і `useGSAP` імпортуємо лише з `src/lib/gsap.ts`: там плагіни вже зареєстровані. Новий плагін реєструємо там само.
- GSAP працює тільки в клієнтських компонентах (`"use client"`): анімацію пишемо в `useGSAP` зі `scope` на ref блоку. Сторінки й секції лишаємо серверними, а рух виносимо в окремий клієнтський компонент-обгортку.
- При `prefers-reduced-motion: reduce` нічого не рухається (`gsap.matchMedia()`). Вміст має бути видимим і без скриптів: у CSS його наперед не ховаємо.
- Наявні CSS-анімації та `PlayOnView` лишаються як є, на GSAP без прохання не переписуємо.
- Правила самої бібліотеки — у скілах `gsap-*`.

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

Сторінка `/work/<slug>` — «фільм» за макетом Figma. Шаблон: `src/app/_work/CaseFilm.tsx`, стилі: `case.css` (класи `cf-`), плівка з екранами: `PathStrip.tsx`, картинки декорацій: `src/assets/case/`.

Текст кейсу пишеться в Keystatic звичайним Markdown. `src/app/_work/case-film-data.ts` ділить його за H2 і впізнає кожну частину за формою, а не за назвою:

- H2 без тексту під ним — слоган на першому екрані;
- щонайменше два абзаци, що починаються жирним, без картинок — проблеми («Lights»); звичайний абзац перед ними — головна фраза;
- одна картинка й абзаци з жирним початком — гримерка: перший такий абзац — імʼя, далі вік, посада та інше через кому; наступні два — записки (пункти через кому або `;`); цитата — окрема картка;
- абзац «01 Home, 02 …» і картинки — плівка; alt картинки стає підписом кадру, короткий абзац (до 60 знаків) після картинки — поясненням до нього;
- рівно дві картинки — «від ескізу до екрана»: перша чорно-біла, друга кольорова;
- список «Main: #407D76» — кольори; фрази «Headings: X.», «Text: Y.» і назви кнопок у “лапках” — шрифти та зразки кнопок.

Частини, якої в тексті немає, на сторінці немає. Нерозпізнаний текст показує `CaseText.tsx` (старі правила розкладки). Квиток на першому екрані бере `role` і `tags`: останній тег — Format, решта — Screens. Екран угорі — `wideCover`, якщо його немає — `cover`.

## CMS (Keystatic)

- Режим локальний (`storage: { kind: "local" }`), GitHub підключимо пізніше. Адмінка: `/keystatic`, англійською.
- Конфіг: `keystatic.config.ts` у корені. Колекція `work` («Work»): поля `title` (разом зі `slug`, який вписується вручну: лише `a-z`, цифри й дефіс), `role`, `year`, `order`, `tags`, `shortDescription`, `cover`, `wideCover`, `coverAlt`, `draft`, `ogImage`, `caseText` (`fields.markdoc`).
- Кейси: `src/content/work/<slug>.md` (поля у frontmatter, текст кейсу — після нього).
- Картинки кейсів: `public/images/work/<slug>/`; теку зі slug Keystatic додає сам, тому `{slug}` у шляху не пишемо. На сайті вони доступні як `/images/work/<slug>/...`.
- Код адмінки: `src/app/(admin)/keystatic` і маршрут `src/app/api/keystatic/[...params]/route.ts`.

## Правила

- Шапка і футер — лише в `src/app/(site)/layout.tsx`, сторінки їх не повторюють.
- Сайт і адмінка мають окремі кореневі layout через route groups: `src/app/(site)` (сторінки сайту, адреси без змін) і `src/app/(admin)` (Keystatic на весь екран, без шапки, футера й фону сайту). Нові сторінки сайту клади в `(site)`.

## Посилання

- План сайту: [Portfolio_Website_Plan_Draft.md](Portfolio_Website_Plan_Draft.md)
- Спільне для всіх сторінок (шапка й футер): [docs/layout.md](docs/layout.md)
