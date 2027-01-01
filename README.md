# Sentimental Squad

**Сайт:** https://shahyaau1.github.io/SentimentalSquad/

Официальный сайт команды Sentimental Squad — состав из 11 участников: ники, имена, aka и описание каждого игрока. Клик по карточке открывает досье участника.

## Стек

- Vite + React 19 + TypeScript
- Tailwind CSS 4, framer-motion
- Шрифты Unbounded и Golos Text лежат локально в `client/public/fonts/`, аватарки — в `client/public/team/icons/`

## Запуск

```bash
pnpm install
pnpm dev:static   # разработка, http://localhost:3000
pnpm build:static # статическая сборка в dist/public
pnpm check        # проверка типов
```

Сайт полностью статичный: сервер и база данных не нужны. Данные команды — в `client/src/data/team.ts`.

<!-- pages-build: 2027-01-01-fix404 -->
