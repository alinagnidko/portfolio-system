# Alina Hnidko — портфоліо UI/UX-дизайнера

![Прев’ю сайту](src/app/(site)/opengraph-image.png)

**[Відкрити сайт](https://portfolio-system-xi-cyan.vercel.app)** · **[Storybook](https://portfolio-system-xi-cyan.vercel.app/storybook/index.html)**

Проєктую сайти й застосунки для продуктових і сервісних команд, щоб люди швидше доходили до своєї мети. Шукаю роботу на фултайм.

## Концепція

Портфоліо оформлене як кінотеатр: перший екран — сцена із завісою, проєкти — афіша, послуги — розклад сеансів, контакти — квиток. Темна тема, кремовий текст, золоті акценти й червона завіса.

## Що вже є

- Перший екран: завіса, що розсувається й реагує на курсор
- Меню, яке на телефоні перетворюється на квитки, а на ноутбуці після першого екрана — на кіноплівку збоку
- Розділи «Showtimes» (як я працюю), «Backstage» і контакти у вигляді квитка, сторінки «Про мене» (`/about`) і «Контакти» (`/contact`)
- Врахована системна настройка «зменшити рух»
- Дизайн-токени та компоненти зі сторінками в Storybook

## У планах

- Кейси: Ali's Premium Dental Care, ToolShare, StudySpace
- Фото та резюме у PDF

Детальніше: [план сайту](Portfolio_Website_Plan_Draft.md).

## Технології

Next.js (App Router), TypeScript, Tailwind CSS, Storybook, Vercel.

## Локальний запуск

```bash
npm install
npm run dev          # http://localhost:3000
npm run storybook    # http://localhost:6006
```

`npm run build` також збирає Storybook у сайт, де він доступний за адресою `/storybook`.
