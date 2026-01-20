# 🎨 TradeOS Bootcamp: Week 5 - Продвинутый фронтенд

## 🎯 Цели недели

1. **Освоить** продвинутые концепции React (хуки, контекст, оптимизация)
2. **Реализовать** state management с Redux Toolkit
3. **Создать** сложные UI компоненты с Tailwind CSS
4. **Настроить** фронтенд-тестирование (Jest, React Testing Library, Cypress)
5. **Реализовать** SPA с роутингом и защищенными маршрутами
6. **Интегрировать** с бэкендом Week 4 (аутентификация, WebSocket)

---

## 📁 СТРУКТУРА ПРОЕКТА

```text
tradeos-week-5-frontend/
├── public/                          # Статические файлы
│   ├── index.html
│   ├── vite.svg
│   └── vendor/                      # CDN зависимости (если npm не работает)
│
├── src/                             # Исходный код
│   ├── api/                         # API клиенты
│   │   ├── axiosClient.ts          # Настройка Axios
│   │   ├── authAPI.ts              # API для аутентификации
│   │   ├── productsAPI.ts          # API для товаров
│   │   └── websocket.ts            # WebSocket клиент
│   │
│   ├── app/                         # Redux и провайдеры
│   │   ├── store/
│   │   │   ├── index.ts            # Redux store
│   │   │   ├── slices/             # Redux слайсы
│   │   │   │   ├── authSlice.ts
│   │   │   │   ├── productsSlice.ts
│   │   │   │   └── uiSlice.ts
│   │   │   └── hooks.ts            # Типизированные хуки
│   │   │
│   │   └── providers/              # React провайдеры
│   │       ├── ReduxProvider.tsx
│   │       └── ThemeProvider.tsx
│   │
│   ├── components/                  # React компоненты
│   │   ├── ui/                     # Базовые UI компоненты
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Table.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── index.ts           # Экспорт всех UI компонентов
│   │   │
│   │   ├── layout/                 # Компоненты макета
│   │   │   ├── Header.tsx         # Шапка приложения
│   │   │   ├── Sidebar.tsx        # Боковая панель
│   │   │   ├── Footer.tsx         # Подвал
│   │   │   └── Layout.tsx         # Основной макет
│   │   │
│   │   ├── auth/                   # Компоненты аутентификации
│   │   │   ├── LoginForm.tsx
│   │   │   ├── RegisterForm.tsx
│   │   │   └── ProfileMenu.tsx
│   │   │
│   │   ├── products/               # Компоненты товаров
│   │   │   ├── ProductCard.tsx    # Карточка товара
│   │   │   ├── ProductTable.tsx   # Таблица товаров
│   │   │   ├── ProductForm.tsx    # Форма товара
│   │   │   └── ProductFilters.tsx # Фильтры
│   │   │
│   │   └── shared/                 # Общие компоненты
│   │       ├── LoadingSpinner.tsx
│   │       ├── ErrorBoundary.tsx
│   │       └── Notification.tsx
│   │
│   ├── features/                   # Feature-based компоненты
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   └── RegisterForm.tsx
│   │   │
│   │   ├── dashboard/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── StatsCards.tsx
│   │   │   └── RecentActivity.tsx
│   │   │
│   │   ├── products/
│   │   │   ├── ProductList.tsx
│   │   │   ├── ProductForm.tsx
│   │   │   ├── ProductFilters.tsx
│   │   │   └── ProductDetail.tsx
│   │   │
│   │   └── admin/
│   │       ├── UsersManagement.tsx
│   │       └── SystemSettings.tsx
│   │
│   ├── hooks/                      # Кастомные React хуки
│   │   ├── useAuth.ts             # Хук для аутентификации
│   │   ├── useWebSocket.ts        # Хук для WebSocket
│   │   ├── useDebounce.ts         # Хук для debounce
│   │   ├── useLocalStorage.ts     # Хук для localStorage
│   │   ├── useProducts.ts         # Хук для работы с товарами
│   │   └── usePagination.ts       # Хук для пагинации
│   │
│   ├── pages/                      # Страницы приложения
│   │   ├── LoginPage.tsx          # Страница входа
│   │   ├── DashboardPage.tsx      # Дашборд
│   │   ├── ProductsPage.tsx       # Страница товаров
│   │   ├── ProductDetailPage.tsx  # Детальная страница товара
│   │   ├── ProfilePage.tsx        # Профиль пользователя
│   │   └── AdminPage.tsx          # Админ-панель
│   │
│   ├── routes/                     # Маршрутизация
│   │   ├── AppRoutes.tsx          # Основные маршруты
│   │   ├── ProtectedRoute.tsx     # Защищенный маршрут
│   │   ├── AdminRoute.tsx         # Админский маршрут
│   │   └── index.ts               # Экспорт маршрутов
│   │
│   ├── styles/                     # Стили
│   │   ├── globals.css            # Глобальные стили
│   │   ├── theme.ts               # Тема приложения
│   │   └── animations.css         # Анимации
│   │
│   ├── types/                      # TypeScript типы
│   │   ├── index.ts               # Экспорт всех типов
│   │   ├── auth.types.ts          # Типы аутентификации
│   │   ├── products.types.ts      # Типы товаров
│   │   ├── api.types.ts           # Типы API
│   │   └── ui.types.ts            # Типы UI
│   │
│   ├── utils/                      # Вспомогательные функции
│   │   ├── formatters.ts          # Форматирование данных
│   │   ├── validators.ts          # Валидация
│   │   ├── constants.ts           # Константы
│   │   ├── helpers.ts             # Общие хелперы
│   │   └── localStorage.ts        # Работа с localStorage
│   │
│   ├── tests/                      # Тесты
│   │   ├── unit/                  # Unit тесты
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   └── utils/
│   │   │
│   │   ├── integration/           # Интеграционные тесты
│   │   │   ├── auth.test.tsx
│   │   │   └── products.test.tsx
│   │   │
│   │   └── e2e/                   # E2E тесты (Cypress)
│   │       ├── cypress/
│   │       │   ├── e2e/
│   │       │   │   ├── auth.cy.ts
│   │       │   │   └── products.cy.ts
│   │       │   └── support/
│   │
│   ├── App.tsx                     # Корневой компонент
│   └── main.tsx                    # Точка входа
│
├── .vscode/                        # Настройки VS Code
│   ├── settings.json
│   └── extensions.json
│
├── cypress.config.ts               # Конфигурация Cypress
├── jest.config.js                  # Конфигурация Jest
├── postcss.config.js               # Конфигурация PostCSS
├── tailwind.config.js              # Конфигурация Tailwind
├── tsconfig.json                   # Конфигурация TypeScript
├── tsconfig.node.json              # Конфигурация TypeScript для Node
├── vite.config.ts                  # Конфигурация Vite
├── package.json                    # Зависимости и скрипты
├── package-lock.json               # Лок файл зависимостей
├── .gitignore                      # Игнорируемые файлы Git
├── .eslintrc.json                  # Конфигурация ESLint
├── .prettierrc                     # Конфигурация Prettier
└── README.md                       # Этот файл
```

---

## 🚀 БЫСТРЫЙ СТАРТ

### Вариант 1: Если npm работает

```bash
# 1. Клонировать или создать проект
git clone <репозиторий-week-5> tradeos-week-5-frontend
cd tradeos-week-5-frontend

# 2. Установить зависимости
npm install

# 3. Запустить сервер разработки
npm run dev
```

### Вариант 2: Если npm не работает (Россия)

```bash
# 1. Используйте готовую структуру из скрипта PowerShell
# или создайте файлы вручную по структуре выше

# 2. Установите минимальные зависимости
npm install react react-dom vite @vitejs/plugin-react typescript --verbose

# 3. Запустите через npx
npx vite
```

### Вариант 3: Запуск без npm

```html
<!-- В public/index.html добавьте CDN ссылки -->
<script src="https://unpkg.com/react@18/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
<!-- Затем используйте обычный JavaScript -->
```

---

## 📦 УСТАНОВКА ЗАВИСИМОСТЕЙ

### Основные зависимости

```bash
# React и TypeScript
npm install react react-dom react-router-dom
npm install @types/react @types/react-dom typescript

# State management
npm install @reduxjs/toolkit react-redux

# UI и стили
npm install tailwindcss postcss autoprefixer
npm install clsx tailwind-merge lucide-react

# Формы и валидация
npm install react-hook-form zod @hookform/resolvers

# API и HTTP
npm install axios

# Утилиты
npm install date-fns
```

### Dev зависимости

```bash
# Сборка и разработка
npm install -D vite @vitejs/plugin-react

# Тестирование
npm install -D jest @testing-library/react @testing-library/jest-dom
npm install -D @testing-library/user-event ts-jest jest-environment-jsdom
npm install -D cypress @types/cypress

# Линтинг и форматирование
npm install -D eslint @typescript-eslint/eslint-plugin
npm install -D prettier eslint-plugin-react-hooks

# Типы
npm install -D @types/node
```

---

## 🛠 СКРИПТЫ PACKAGE.JSON

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext ts,tsx",
    "lint:fix": "eslint src --ext ts,tsx --fix",
    "format": "prettier --write \"src/**/*.{ts,tsx,css}\"",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:e2e": "cypress run",
    "test:e2e:open": "cypress open",
    "type-check": "tsc --noEmit",
    "prepare": "husky install"
  }
}
```

---

## 🎯 ЗАДАНИЯ НЕДЕЛИ 5

### 🔹 **Часть 1: Настройка проекта (обязательно)**

- [ ] **1.1** Создать проект React + TypeScript с Vite
- [ ] **1.2** Настроить Tailwind CSS
- [ ] **1.3** Настроить Redux Toolkit store
- [ ] **1.4** Настроить React Router
- [ ] **1.5** Создать базовую структуру компонентов

### 🔹 **Часть 2: State Management (обязательно)**

- [ ] **2.1** Создать Redux слайсы: auth, products, ui
- [ ] **2.2** Реализовать асинхронные thunk'и для API
- [ ] **2.3** Создать кастомные хуки для Redux
- [ ] **2.4** Реализовать persistence в localStorage

### 🔹 **Часть 3: Компоненты (обязательно)**

- [ ] **3.1** Создать UI компоненты: Button, Input, Table, Modal
- [ ] **3.2** Реализовать ProductTable с сортировкой и фильтрацией
- [ ] **3.3** Создать ProductForm с валидацией (React Hook Form + Zod)
- [ ] **3.4** Реализовать Layout компоненты: Header, Sidebar, Footer

### 🔹 **Часть 4: Маршрутизация (обязательно)**

- [ ] **4.1** Настроить AppRoutes со всеми страницами
- [ ] **4.2** Реализовать ProtectedRoute для защиты маршрутов
- [ ] **4.3** Создать AdminRoute для админских разделов
- [ ] **4.4** Реализовать ленивую загрузку (lazy loading) страниц

### 🔹 **Часть 5: Интеграция с бэкендом (обязательно)**

- [ ] **5.1** Создать API клиент с Axios
- [ ] **5.2** Реализовать интерсепторы для JWT токенов
- [ ] **5.3** Интегрировать авторизацию с Week 3 бэкендом
- [ ] **5.4** Реализовать WebSocket соединение для real-time

### 🔹 **Часть 6: Тестирование (обязательно)**

- [ ] **6.1** Написать unit тесты для компонентов
- [ ] **6.2** Написать тесты для Redux слайсов
- [ ] **6.3** Написать интеграционные тесты
- [ ] **6.4** Написать E2E тесты с Cypress

### 🔹 **Дополнительные задачи (по желанию)**

- [ ] **7.1** Реализовать темную/светлую тему
- [ ] **7.2** Добавить PWA функциональность
- [ ] **7.3** Реализовать офлайн-режим
- [ ] **7.4** Добавить интернационализацию (i18n)
- [ ] **7.5** Оптимизировать bundle size с code splitting

---

## ✅ КРИТЕРИИ ПРОВЕРКИ (25 баллов)

### **Обязательные требования (15 баллов):**

- [ ] **3 балла** - Проект на React + TypeScript с Vite
- [ ] **3 балла** - State management с Redux Toolkit
- [ ] **3 балла** - Компоненты с Tailwind CSS
- [ ] **3 балла** - Маршрутизация с защищенными маршрутами
- [ ] **3 балла** - Интеграция с бэкендом Week 4

### **Дополнительные задачи (до 10 баллов):**

- [ ] **2 балла** - Unit и интеграционные тесты
- [ ] **2 балла** - E2E тесты с Cypress
- [ ] **2 балла** - Оптимизация производительности
- [ ] **2 балла** - PWA функциональность
- [ ] **2 балла** - Темная/светлая тема

**Проходной балл:** 15/25

---

## 🧪 ТЕСТИРОВАНИЕ

### Unit тесты

```bash
# Запуск всех тестов
npm test

# Запуск в watch режиме
npm run test:watch

# Запуск с покрытием
npm run test:coverage
```

### E2E тесты

```bash
# Запуск в headless режиме
npm run test:e2e

# Открыть Cypress GUI
npm run test:e2e:open
```

### Пример теста компонента

```typescript
// src/tests/unit/components/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../../../components/ui/Button';

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    
    fireEvent.click(screen.getByText('Click me'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
```

---

## 🔧 КОНФИГУРАЦИЯ

### Vite (vite.config.ts)

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})
```

### Tailwind (tailwind.config.js)

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        }
      }
    },
  },
  plugins: [],
}
```

---

## 🚀 ДЕПЛОЙ

### Сборка production версии

```bash
npm run build
```

### Preview сборки

```bash
npm run preview
```

### Docker для фронтенда

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

---

## 💡 СОВЕТЫ ДЛЯ РАЗРАБОТКИ

### Производительность

1. **Используйте React.memo()** для оптимизации ререндеров
2. **Используйте useCallback/useMemo** для функций и вычислений
3. **Реализуйте lazy loading** для страниц и компонентов
4. **Оптимизируйте изображения** и статические файлы
5. **Используйте код-сплиттинг** для уменьшения bundle size

### TypeScript

1. **Строгая типизация** всех пропсов и состояний
2. **Интерфейсы для API** ответов
3. **Generic типы** для reusable компонентов
4. **Type guards** для безопасного доступа к данным

### Архитектура

1. **Feature-based структура** для масштабируемости
2. **Кастомные хуки** для логики компонентов
3. **Компоненты без состояния** где возможно
4. **Единый источник истины** для данных

---

## 🆘 РЕШЕНИЕ ПРОБЛЕМ

### Проблема: npm не устанавливает зависимости

**Решение:**

```bash
# 1. Очистите кэш
npm cache clean --force

# 2. Используйте зеркало
npm config set registry https://registry.npmmirror.com/

# 3. Установите по одному
npm install react --verbose
npm install react-dom --verbose

# 4. Или используйте yarn/pnpm
npm install -g yarn
yarn install
```

### Проблема: TypeScript ошибки

**Решение:**

```bash
# Проверьте типы
npm run type-check

# Установите недостающие типы
npm install -D @types/[package-name]
```

### Проблема: Tailwind не работает

**Решение:**

1. Убедитесь что `tailwind.config.js` существует
2. Проверьте что `globals.css` импортирует Tailwind
3. Перезапустите dev сервер

---

## 📚 РЕСУРСЫ ДЛЯ ОБУЧЕНИЯ

### Официальная документация

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)

### Курсы и туториалы

- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Frontend Masters: React & TypeScript](https://frontendmasters.com/courses/react-typescript/)
- [FreeCodeCamp React Course](https://www.freecodecamp.org/news/tag/react/)

### YouTube каналы

- [Ulbi TV](https://www.youtube.com/c/UlbiTV) - React, TypeScript
- [WebDev](https://www.youtube.com/c/WebDevSimplified) - Фронтенд разработка
- [Academind](https://www.youtube.com/c/Academind) - Продвинутый фронтенд

---

## 🎉 ФИНАЛЬНЫЙ ПРОЕКТ НЕДЕЛИ

Создать **полноценный административный интерфейс TradeOS**:

### Требования

1. **Дашборд** с графиками и статистикой
2. **Управление товарами** (CRUD с real-time обновлениями)
3. **Управление пользователями** (для админов)
4. **Система уведомлений** (WebSocket)
5. **Responsive дизайн** (мобильная адаптация)
6. **Оптимизация производительности**
7. **Полное покрытие тестами**

### Функции

- ✅ Аутентификация и авторизация
- ✅ JWT токены с refresh
- ✅ Ролевая модель (user/manager/admin)
- ✅ Реальный API с бэкендом
- ✅ WebSocket для уведомлений
- ✅ Экспорт данных в CSV/Excel
- ✅ Поиск и фильтрация с пагинацией

---

## 📞 ПОДДЕРЖКА

### Каналы связи

- **💬 Telegram чат:** [ссылка в Classroom]
- **📢 Канал:** @tradeos_bootcamp
- **👨‍🏫 Консультации:** Пн-Пт 19:00-20:00
- **🐛 Issues:** GitHub Issues в вашем репозитории

### Менторы недели 5

- **Александр (Frontend Lead):** @alex_frontend
  - Специализация: React, TypeScript, State Management
  - Часы приема: Пн, Ср, Пт 18:00-19:00
  
- **Мария (UI/UX Expert):** @maria_ui
  - Специализация: Tailwind CSS, Component Design
  - Часы приема: Вт, Чт 17:00-18:00

---

## ⏰ ДЕДЛАЙНЫ

### Расписание недели

- **Понедельник:** Настройка проекта, изучение React + TypeScript
- **Вторник:** State Management с Redux Toolkit
- **Среда:** Компоненты и UI с Tailwind CSS
- **Четверг:** Маршрутизация и интеграция с API
- **Пятница:** Тестирование и оптимизация
- **Суббота:** Дополнительные задачи и рефакторинг
- **Воскресенье:** Финальная проверка и сдача

### Основные дедлайны

- 🟢 **Основное задание:** Воскресенье, 23:59
- 🟡 **Code review:** Понедельник-вторник
- 🔴 **Исправления:** До среды

---

**Удачи в освоении продвинутого фронтенда! Помните: сегодня вы создаете компоненты, завтра — целые экосистемы!** 🚀
