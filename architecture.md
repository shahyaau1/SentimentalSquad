# Sentimental Squad — architecture & design

Static one-page site (Vite/React, no server/database). Content from the old
GitHub site https://github.com/shahyaau1/Sentimental (8 members, photos,
member videos, Madcon «Beggin'» track).

## Design
- **Movement:** тёплый «золотой час» — мягкий закат, зерно плёнки, неоновое свечение, как вайб старых фан-сайтов, собранный аккуратно.
- **Principles:** тепло важнее агрессии; мемный контент подаётся с юмором, но без жести; каждое фото — как памятная карточка; движение плавное и «дышащее».
- **Colors:** глубокий индиго-фиолетовый фон, тёплые персик/розовый/янтарь акценты, у каждого участника свой градиент.
- **Layout:** hero с большим заголовком и парящими аватарками → бегущая строка → сетка карточек команды (клик открывает досье с видео) → атмосферная секция → видео-стена Максима → финал с Discord/GitHub.
- **Signature:** парящие круглые фото, мягкое свечение за карточками, бегущая строка с никами, кастомный курсор-свечение за мышью.
- **Animation:** framer-motion — появление по скроллу, spring-hover карточек, параллакс в hero, плавающие блики. prefers-reduced-motion уважается.
- **Typography:** Unbounded (заголовки, кириллица) + Golos Text (текст, кириллица).
- **Voice:** дружески-мемный, без мата в заголовках; описания участников — смягчённые версии оригиналов со старого сайта.

## Structure
- `client/src/data/team.ts` — данные участников
- `client/src/pages/Home.tsx` — главная страница (hero, команда, атмосфера, видео, финал)
- `client/src/components/MemberCard.tsx`, `MemberModal.tsx`, `Marquee.tsx`, `MusicToggle.tsx`
- `client/public/team/` — фото, сжатые видео и трек со старого сайта
