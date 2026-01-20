# ?? TradeOS Bootcamp - Week 5: Продвинутый фронтенд

## Описание проекта
Административный интерфейс TradeOS с современным стеком технологий.

## ?? Быстрый старт

### Установка зависимостей
\\\ash
npm install
\\\

### Запуск в режиме разработки
\\\ash
npm run dev
\\\

### Сборка для production
\\\ash
npm run build
\\\

### Превью сборки
\\\ash
npm run preview
\\\

### Тестирование
\\\ash
# Unit тесты
npm test

# E2E тесты (Cypress)
npm run cypress:open
\\\

## ?? Структура проекта
\\\
tradeos-week-5-frontend/
+-- src/
¦   +-- api/          # API клиенты
¦   +-- app/          # Redux store и провайдеры
¦   +-- components/   # UI компоненты
¦   +-- features/     # Feature-based компоненты
¦   +-- hooks/        # Кастомные хуки
¦   +-- pages/        # Страницы
¦   +-- routes/       # Маршрутизация
¦   +-- styles/       # Стили
¦   +-- types/        # TypeScript типы
¦   +-- utils/        # Утилиты
¦   L-- tests/        # Тесты
+-- public/           # Статические файлы
L-- ...config файлы
\\\

## ??? Технологии
- React 18 + TypeScript
- Vite
- Redux Toolkit / Zustand
- Tailwind CSS + shadcn/ui
- React Router 6
- React Hook Form + Zod
- TanStack Query
- Jest + RTL + Cypress
- WebSocket

## ?? Лицензия
MIT
