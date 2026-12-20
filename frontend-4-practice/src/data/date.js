/** Массивы и чистые функции для работы с датами */

export const MONTHS_NOMINATIVE = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

export const MONTHS_GENITIVE = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
];

export const DAYS_OF_WEEK = [
  'Воскресенье', 'Понедельник', 'Вторник', 'Среда',
  'Четверг', 'Пятница', 'Суббота'
];

/**
 * Сетка календаря: массив ячеек { day: number|null, isCurrentMonth: boolean }
 * month — 0-индексный
 */
export function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  let startWeekday = firstDay.getDay() - 1;
  if (startWeekday < 0) startWeekday = 6;

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];

  for (let i = 0; i < startWeekday; i++) {
    cells.push({ day: null, isCurrentMonth: false });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, isCurrentMonth: true });
  }

  while (cells.length % 7 !== 0) {
    cells.push({ day: null, isCurrentMonth: false });
  }

  return cells;
}

/** Сравнивает две даты по году/месяцу/дню. Возвращает -1 | 0 | 1 */
export function compareDates(date1, date2) {
  const d1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate());
  const d2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate());
  if (d1 < d2) return -1;
  if (d1 > d2) return 1;
  return 0;
}

/** Можно ли выбрать день (не в прошлом) */
export function isDateSelectable(day, month, year, today) {
  const date = new Date(year, month, day);
  return compareDates(date, today) >= 0;
}

/** Форматирует выбранную дату и время для нижней панели */
export function formatSelection(year, month, day, time) {
  if (!day) return '—';
  const date = new Date(year, month, day);
  const weekday = DAYS_OF_WEEK[date.getDay()];
  const monthName = MONTHS_GENITIVE[month];
  let result = `${weekday}, ${day} ${monthName} ${year}`;
  if (time) {
    result += ` · ${time}`;
  }
  return result;
}
