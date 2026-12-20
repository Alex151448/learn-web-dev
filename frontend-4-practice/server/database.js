/**
 * «База данных» имитационного сервера.
 * today — «сегодня» (можно поменять для проверки прошлых дней).
 * slotsByDate — слоты по ключу "YYYY-M-D" (month 0-индексный).
 */

export const today = {
  day: 20,
  month: 11, // декабрь (0-индекс)
  year: 2026,
};

/** Генерирует набор слотов с детерминированной «занятостью» */
function makeSlots(seed) {
  const times = [
    '10:00', '10:45', '11:30', '12:15', '13:00',
    '13:45', '14:30', '15:15', '16:00', '16:45',
    '17:30', '18:15', '19:00', '19:45', '20:30'
  ];

  const busyIndexes = [];
  if (seed % 3 === 0) busyIndexes.push(0, 3, 8);
  if (seed % 3 === 1) busyIndexes.push(1, 5, 9, 13);
  if (seed % 3 === 2) busyIndexes.push(2, 4, 7, 11);

  return times.map((time, index) => ({
    time,
    available: !busyIndexes.includes(index),
  }));
}

/**
 * Возвращает слоты для даты.
 * Если для даты нет явной записи — генерируем на лету.
 */
export function getSlots(day, month, year) {
  const key = `${year}-${month}-${day}`;
  if (slotsByDate[key]) {
    return slotsByDate[key];
  }
  return makeSlots(day + month * 31);
}

/** Явные наборы для нескольких дат (для демонстрации) */
const slotsByDate = {
  // 20 декабря 2026 — «сегодня»
  '2026-11-20': [
    { time: '10:00', available: false },
    { time: '10:45', available: true },
    { time: '11:30', available: true },
    { time: '12:15', available: false },
    { time: '13:00', available: true },
    { time: '13:45', available: true },
    { time: '14:30', available: true },
    { time: '15:15', available: true },
    { time: '16:00', available: false },
    { time: '16:45', available: true },
    { time: '17:30', available: true },
    { time: '18:15', available: true },
    { time: '19:00', available: true },
    { time: '19:45', available: false },
    { time: '20:30', available: true },
  ],
  // 21 декабря — почти всё свободно
  '2026-11-21': [
    { time: '10:00', available: true },
    { time: '10:45', available: true },
    { time: '11:30', available: true },
    { time: '12:15', available: true },
    { time: '13:00', available: false },
    { time: '13:45', available: true },
    { time: '14:30', available: true },
    { time: '15:15', available: true },
    { time: '16:00', available: true },
    { time: '16:45', available: true },
    { time: '17:30', available: false },
    { time: '18:15', available: true },
    { time: '19:00', available: true },
    { time: '19:45', available: true },
    { time: '20:30', available: true },
  ],
};
