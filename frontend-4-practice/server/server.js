/**
 * Vite-плагин: имитационный API-сервер.
 * Перехватывает /api/* и отвечает JSON с небольшой задержкой.
 */

import { today, getSlots } from './database.js';

const DELAY_MS = 600; // задержка для имитации сети

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

export function mockApiPlugin() {
  return {
    name: 'mock-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, 'http://localhost');

        // GET /api/booking/today
        if (req.method === 'GET' && url.pathname === '/api/booking/today') {
          await delay(DELAY_MS);
          return sendJson(res, 200, today);
        }

        // GET /api/slots?day=&month=&year=
        if (req.method === 'GET' && url.pathname === '/api/slots') {
          const day = Number(url.searchParams.get('day'));
          const month = Number(url.searchParams.get('month'));
          const year = Number(url.searchParams.get('year'));

          if (!day || Number.isNaN(month) || !year) {
            return sendJson(res, 400, { error: 'Нужны параметры day, month, year' });
          }

          await delay(DELAY_MS);

          // Для проверки ошибки: day=99 вернёт 500
          if (day === 99) {
            return sendJson(res, 500, { error: 'Внутренняя ошибка сервера' });
          }

          const slots = getSlots(day, month, year);
          return sendJson(res, 200, {
            date: { day, month, year },
            slots,
          });
        }

        next();
      });
    },
  };
}
