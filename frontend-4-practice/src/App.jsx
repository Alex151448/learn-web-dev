import { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CalendarHeader from './components/CalendarHeader';
import CalendarGrid from './components/CalendarGrid';
import TimeSlots from './components/TimeSlots';
import SelectionBar from './components/SelectionBar';
import { fetchToday, fetchSlots } from './api';
import { formatSelection } from './data/date';
import './styles/app.css';

export default function App() {
  // --- «Сегодня» с сервера ---
  const [today, setToday] = useState(null); // Date
  const [todayLoading, setTodayLoading] = useState(true);
  const [todayError, setTodayError] = useState(null);

  // --- Календарь ---
  const [currentYear, setCurrentYear] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  // --- Слоты ---
  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState(null);

  // Для защиты от гонок: игнорируем устаревшие ответы
  const slotsRequestId = useRef(0);

  // 1. Загрузка «сегодня» при монтировании
  useEffect(() => {
    let cancelled = false;

    async function loadToday() {
      setTodayLoading(true);
      setTodayError(null);
      try {
        const data = await fetchToday(); // { day, month, year }
        if (cancelled) return;

        const date = new Date(data.year, data.month, data.day);
        setToday(date);
        setCurrentYear(data.year);
        setCurrentMonth(data.month);
        setSelectedDay(data.day);
      } catch (err) {
        if (!cancelled) {
          setTodayError(err.message || 'Ошибка загрузки');
        }
      } finally {
        if (!cancelled) {
          setTodayLoading(false);
        }
      }
    }

    loadToday();
    return () => {
      cancelled = true;
    };
  }, []);

  // 2. Загрузка слотов при смене выбранного дня
  useEffect(() => {
    if (selectedDay == null || currentYear == null || currentMonth == null) {
      setSlots([]);
      return;
    }

    const requestId = ++slotsRequestId.current;
    let cancelled = false;

    async function loadSlots() {
      setSlotsLoading(true);
      setSlotsError(null);
      setSlots([]);

      try {
        const data = await fetchSlots({
          day: selectedDay,
          month: currentMonth,
          year: currentYear,
        });

        // Игнорируем устаревший ответ
        if (cancelled || requestId !== slotsRequestId.current) return;

        // Дополнительная проверка: дата в ответе совпадает с выбранной
        const d = data.date;
        if (
          d.day !== selectedDay ||
          d.month !== currentMonth ||
          d.year !== currentYear
        ) {
          return;
        }

        setSlots(data.slots);
      } catch (err) {
        if (!cancelled && requestId === slotsRequestId.current) {
          setSlotsError(err.message || 'Ошибка загрузки слотов');
        }
      } finally {
        if (!cancelled && requestId === slotsRequestId.current) {
          setSlotsLoading(false);
        }
      }
    }

    loadSlots();
    return () => {
      cancelled = true;
    };
  }, [selectedDay, currentMonth, currentYear]);

  // --- Обработчики ---

  function handlePrevMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
    setSelectedDay(null);
    setSelectedTime(null);
    setSlots([]);
  }

  function handleNextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
    setSelectedDay(null);
    setSelectedTime(null);
    setSlots([]);
  }

  function handleDayClick(day) {
    setSelectedDay(day);
    setSelectedTime(null); // сброс времени
  }

  function handleTimeClick(time) {
    setSelectedTime(time);
  }

  function handleNext() {
    if (!selectedDay || !selectedTime) return;
    const text = formatSelection(currentYear, currentMonth, selectedDay, selectedTime);
    alert(`Переход к следующему шагу\n\nВыбрано: ${text}`);
  }

  // --- Рендер состояний загрузки / ошибки «сегодня» ---

  if (todayLoading) {
    return (
      <div className="page">
        <Header />
        <main className="main">
          <div className="container">
            <div className="page-status">
              <div className="slots-status__spinner" />
              <p>Загрузка…</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (todayError) {
    return (
      <div className="page">
        <Header />
        <main className="main">
          <div className="container">
            <div className="page-status page-status--error">
              <p>{todayError}</p>
              <button
                className="btn btn--primary"
                type="button"
                onClick={() => window.location.reload()}
              >
                Повторить
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page">
      <Header />

      <main className="main">
        <div className="container">
          {/* Прогресс */}
          <div className="progress">
            <div className="progress__bar">
              <div className="progress__fill" style={{ width: '60%' }} />
            </div>
            <p className="progress__text">Шаг 3 из 5 — Выбор даты и времени</p>
          </div>

          {/* Заголовок */}
          <div className="page-header">
            <a href="#" className="back-link">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M12.5 15L7.5 10L12.5 5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Назад
            </a>
            <h1 className="page-title">Выберите дату и время</h1>
          </div>

          {/* Краткая карточка выбора */}
          <div className="summary-card">
            <div className="summary-card__item">
              <span className="summary-card__label">Мастер</span>
              <span className="summary-card__value">Алексей</span>
            </div>
            <div className="summary-card__divider" />
            <div className="summary-card__item">
              <span className="summary-card__label">Услуга</span>
              <span className="summary-card__value">Мужская стрижка · 45 мин</span>
            </div>
            <div className="summary-card__divider" />
            <div className="summary-card__item">
              <span className="summary-card__label">Цена</span>
              <span className="summary-card__value summary-card__value--accent">1 800 ₽</span>
            </div>
          </div>

          {/* Календарь + слоты */}
          <div className="booking-layout">
            <section className="calendar-section">
              <div className="calendar">
                <CalendarHeader
                  year={currentYear}
                  month={currentMonth}
                  onPrev={handlePrevMonth}
                  onNext={handleNextMonth}
                />
                <CalendarGrid
                  year={currentYear}
                  month={currentMonth}
                  selectedDay={selectedDay}
                  today={today}
                  onDayClick={handleDayClick}
                />
              </div>
            </section>

            <TimeSlots
              year={currentYear}
              month={currentMonth}
              selectedDay={selectedDay}
              selectedTime={selectedTime}
              slots={slots}
              loading={slotsLoading}
              error={slotsError}
              onTimeClick={handleTimeClick}
            />
          </div>

          {/* Нижняя панель */}
          <SelectionBar
            year={currentYear}
            month={currentMonth}
            selectedDay={selectedDay}
            selectedTime={selectedTime}
            onNext={handleNext}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
