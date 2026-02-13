# Nomad Casino KZ

Онлайн казино портал для Казахстана. Домен: **nomadcasinokz.com**

## Возможности

- 🇷🇺 Русский язык
- 🇰🇿 Казахский язык (қазақша)
- 🔍 Сильное SEO: meta-теги, sitemap.xml, robots.txt, JSON-LD разметка
- 📱 Адаптивный дизайн
- ⚡ Next.js 14 с App Router

## Запуск

```bash
npm install
npm run dev
```

Сайт откроется на [http://localhost:3000](http://localhost:3000)

## Сборка

```bash
npm run build
npm start
```

## Структура

- `src/app/[lang]/` — страницы с поддержкой языков (ru, kk)
- `src/i18n/` — словари переводов
- `src/components/` — UI компоненты
- Автоматический редирект с `/` на `/ru` или `/kk` по Accept-Language
