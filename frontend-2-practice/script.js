/**
 * Выбор даты и времени — нативный JS
 * Структура: данные → состояние → чистые функции → рендер → обработчики → init
 */

// ===== Данные =====

const MONTHS_NOMINATIVE = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

const MONTHS_GENITIVE = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
];

const DAYS_OF_WEEK = [
  'Воскресенье', 'Понедельник', 'Вторник', 'Среда',
  'Четверг', 'Пятница', 'Суббота'
];

/** Базовый набор возможных слотов */
const ALL_SLOTS = [
  '10:00', '10:45', '11:30', '12:15', '13:00',
  '13:45', '14:30', '15:15', '16:00', '16:45',
  '17:30', '18:15', '19:00', '19:45', '20:30'
];

/**
 * Возвращает слоты для конкретной даты.
 * Часть слотов помечается как занятые (для демонстрации).
 * В реальном проекте данные приходили бы с сервера.
 */
function getSlotsForDate(year, month, day) {
  // Простая детерминированная «занятость» на основе дня
  const busyIndexes = [];
  const seed = day + month * 31;
  if (seed % 3 === 0) busyIndexes.push(0, 3, 8);
  if (seed % 3 === 1) busyIndexes.push(1, 5, 9, 13);
  if (seed % 3 === 2) busyIndexes.push(2, 4, 7, 11);

  return ALL_SLOTS.map((time, index) => ({
    time,
    available: !busyIndexes.includes(index)
  }));
}

// ===== Состояние =====

const state = {
  currentYear: null,
  currentMonth: null,   // 0–11
  selectedDay: null,    // число дня или null
  selectedTime: null,   // строка 'HH:MM' или null
  today: null           // Date (начало дня)
};

// ===== Чистые функции =====

/**
 * Строит сетку календаря: массив из 42 ячеек (6 недель × 7 дней).
 * Каждая ячейка: { day: number|null, isCurrentMonth: boolean }
 * Месяц — 0-индексный.
 */
function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  // День недели: 0 = вс → переводим в пн=0
  let startWeekday = firstDay.getDay() - 1;
  if (startWeekday < 0) startWeekday = 6;

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];

  // Пустые ячейки до первого дня
  for (let i = 0; i < startWeekday; i++) {
    cells.push({ day: null, isCurrentMonth: false });
  }

  // Дни текущего месяца
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, isCurrentMonth: true });
  }

  // Добиваем до кратного 7 (полная сетка)
  while (cells.length % 7 !== 0) {
    cells.push({ day: null, isCurrentMonth: false });
  }

  return cells;
}

/** Сравнивает две даты только по году/месяцу/дню. Возвращает -1 | 0 | 1 */
function compareDates(date1, date2) {
  const d1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate());
  const d2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate());
  if (d1 < d2) return -1;
  if (d1 > d2) return 1;
  return 0;
}

/** Можно ли выбрать день (не в прошлом) */
function isDateSelectable(day, month, year, today) {
  const date = new Date(year, month, day);
  return compareDates(date, today) >= 0;
}

/** Форматирует выбранную дату и время для нижней панели */
function formatSelection(year, month, day, time) {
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

// ===== DOM-элементы =====

const els = {
  calendarMonth: null,
  calendarDays: null,
  slotsTitle: null,
  slotsGrid: null,
  selectionText: null,
  nextBtn: null,
  prevMonthBtn: null,
  nextMonthBtn: null
};

function cacheElements() {
  els.calendarMonth = document.getElementById('calendar-month');
  els.calendarDays = document.getElementById('calendar-days');
  els.slotsTitle = document.getElementById('slots-title');
  els.slotsGrid = document.getElementById('slots-grid');
  els.selectionText = document.getElementById('selection-text');
  els.nextBtn = document.getElementById('next-btn');
  els.prevMonthBtn = document.getElementById('prev-month');
  els.nextMonthBtn = document.getElementById('next-month');
}

// ===== Рендер =====

function renderCalendar() {
  const { currentYear, currentMonth, selectedDay, today } = state;
  const cells = buildCalendarGrid(currentYear, currentMonth);

  els.calendarMonth.textContent = `${MONTHS_NOMINATIVE[currentMonth]} ${currentYear}`;

  let html = '';
  cells.forEach((cell) => {
    if (!cell.isCurrentMonth || cell.day === null) {
      html += '<button class="calendar__day calendar__day--empty" type="button" disabled></button>';
      return;
    }

    const selectable = isDateSelectable(cell.day, currentMonth, currentYear, today);
    const isSelected = selectedDay === cell.day;
    const isToday =
      cell.day === today.getDate() &&
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear();

    const classes = ['calendar__day'];
    if (!selectable) classes.push('calendar__day--disabled');
    if (isSelected) classes.push('calendar__day--selected');
    if (isToday) classes.push('calendar__day--today');

    const disabledAttr = selectable ? '' : ' disabled';
    html += `<button class="${classes.join(' ')}" type="button" data-day="${cell.day}"${disabledAttr}>${cell.day}</button>`;
  });

  els.calendarDays.innerHTML = html;

  // Вешаем обработчики заново после перерисовки
  els.calendarDays.querySelectorAll('.calendar__day:not(.calendar__day--empty):not(.calendar__day--disabled)').forEach((btn) => {
    btn.addEventListener('click', onDayClick);
  });
}

function renderTimeSlots() {
  const { currentYear, currentMonth, selectedDay, selectedTime } = state;

  if (!selectedDay) {
    els.slotsTitle.textContent = 'Свободное время';
    els.slotsGrid.innerHTML = '<p class="slots-section__hint" style="grid-column:1/-1">Сначала выберите дату</p>';
    return;
  }

  const monthName = MONTHS_GENITIVE[currentMonth];
  els.slotsTitle.textContent = `Свободное время на ${selectedDay} ${monthName}`;

  const slots = getSlotsForDate(currentYear, currentMonth, selectedDay);

  let html = '';
  slots.forEach((slot) => {
    const classes = ['slot'];
    if (!slot.available) {
      classes.push('slot--busy');
    } else if (selectedTime === slot.time) {
      classes.push('slot--selected');
    }

    const disabledAttr = slot.available ? '' : ' disabled';
    html += `<button class="${classes.join(' ')}" type="button" data-time="${slot.time}"${disabledAttr}>${slot.time}</button>`;
  });

  els.slotsGrid.innerHTML = html;

  // Обработчики на свободные слоты
  els.slotsGrid.querySelectorAll('.slot:not(.slot--busy)').forEach((btn) => {
    btn.addEventListener('click', onTimeSlotClick);
  });
}

function updateBottomBar() {
  const { currentYear, currentMonth, selectedDay, selectedTime } = state;
  els.selectionText.textContent = formatSelection(currentYear, currentMonth, selectedDay, selectedTime);

  // Кнопка «Далее» активна только когда выбраны и день, и время
  els.nextBtn.disabled = !(selectedDay && selectedTime);
}

function renderAll() {
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

// ===== Обработчики =====

function onDayClick(event) {
  const day = Number(event.currentTarget.dataset.day);
  if (!day) return;

  // Сбрасываем время при смене дня
  state.selectedDay = day;
  state.selectedTime = null;

  renderAll();
}

function onTimeSlotClick(event) {
  const time = event.currentTarget.dataset.time;
  if (!time) return;

  state.selectedTime = time;
  renderTimeSlots();
  updateBottomBar();
}

function setupMonthNavigation() {
  els.prevMonthBtn.addEventListener('click', () => {
    state.currentMonth -= 1;
    if (state.currentMonth < 0) {
      state.currentMonth = 11;
      state.currentYear -= 1;
    }
    // Сбрасываем выбор, если ушли с выбранного месяца
    state.selectedDay = null;
    state.selectedTime = null;
    renderAll();
  });

  els.nextMonthBtn.addEventListener('click', () => {
    state.currentMonth += 1;
    if (state.currentMonth > 11) {
      state.currentMonth = 0;
      state.currentYear += 1;
    }
    state.selectedDay = null;
    state.selectedTime = null;
    renderAll();
  });
}

function setupNextButton() {
  els.nextBtn.addEventListener('click', () => {
    if (!state.selectedDay || !state.selectedTime) return;
    const text = formatSelection(state.currentYear, state.currentMonth, state.selectedDay, state.selectedTime);
    alert(`Переход к следующему шагу\n\nВыбрано: ${text}`);
  });
}

// ===== Инициализация =====

function init() {
  cacheElements();

  // «Сегодня» — реальная текущая дата
  const now = new Date();
  state.today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  state.currentYear = state.today.getFullYear();
  state.currentMonth = state.today.getMonth();

  // По умолчанию выбираем сегодняшний день
  state.selectedDay = state.today.getDate();
  state.selectedTime = null;

  setupMonthNavigation();
  setupNextButton();
  renderAll();
}

document.addEventListener('DOMContentLoaded', init);
