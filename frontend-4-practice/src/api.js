/**
 * Клиент API: функции для запросов к имитационному серверу.
 */

export async function fetchToday() {
  const response = await fetch('/api/booking/today');
  if (!response.ok) {
    throw new Error('Не удалось загрузить текущую дату');
  }
  return response.json(); // { day, month, year }
}

/**
 * @param {{ day: number, month: number, year: number }} date
 * @returns {Promise<{ date: object, slots: Array<{ time: string, available: boolean }> }>}
 */
export async function fetchSlots(date) {
  const params = new URLSearchParams({
    day: String(date.day),
    month: String(date.month),
    year: String(date.year),
  });

  const response = await fetch(`/api/slots?${params}`);
  if (!response.ok) {
    throw new Error('Не удалось загрузить слоты');
  }
  return response.json(); // { date, slots }
}
