# Frontend Practice 4 — React + имитационный сервер

Страница «Выбор даты и времени» с загрузкой данных через API.

## Запуск

```bash
cd frontend-4-practice
npm install
npm run dev
```

Откройте http://localhost:3000

## API (можно проверить в браузере)

| Метод | URL | Ответ |
|-------|-----|-------|
| GET | `/api/booking/today` | `{ day, month, year }` |
| GET | `/api/slots?day=&month=&year=` | `{ date, slots }` |

`month` — 0-индексный (11 = декабрь).

Примеры:
- http://localhost:3000/api/booking/today
- http://localhost:3000/api/slots?day=20&month=11&year=2026

## Структура

```
frontend-4-practice/
├── server/
│   ├── database.js   — «база»: today + слоты
│   └── server.js     — Vite-плагин, эндпоинты
├── src/
│   ├── api.js        — fetchToday(), fetchSlots()
│   ├── App.jsx       — состояние + useEffect
│   ├── data/date.js
│   ├── styles/app.css
│   └── components/
└── …
```

## Что работает

1. **При открытии** — «Загрузка…», затем календарь на месяц с сервера, выбран «сегодня».
2. **Клик по дню** — «Загрузка слотов…», затем сетка слотов.
3. **Ошибка** — понятное сообщение (не бесконечный спиннер).
4. **Защита от гонок** — быстрые клики по дням не показывают устаревшие слоты.

## Три состояния для каждого запроса

| Состояние | today | slots |
|-----------|-------|-------|
| loading | спиннер на всю страницу | «Загрузка слотов…» |
| error | сообщение + «Повторить» | текст ошибки |
| data | календарь | сетка слотов |

## Настройка

- **Задержка сети:** `DELAY_MS` в `server/server.js` (по умолчанию 600 мс).
- **Дата «сегодня»:** `server/database.js` → `today`.
- **Слоты:** `getSlots()` / `slotsByDate` в `database.js`.
