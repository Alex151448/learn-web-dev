import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CalendarHeader from './components/CalendarHeader';
import CalendarGrid from './components/CalendarGrid';
import TimeSlots from './components/TimeSlots';
import SelectionBar from './components/SelectionBar';
import { formatSelection } from './data/date';
import './styles/app.css';

// «Сегодня» — фиксируем один раз при загрузке модуля
const today = (() => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
})();

export default function App() {
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [selectedTime, setSelectedTime] = useState(null);

  function handlePrevMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
    setSelectedDay(null);
    setSelectedTime(null);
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
  }

  function handleDayClick(day) {
    setSelectedDay(day);
    setSelectedTime(null); // сброс времени при смене дня
  }

  function handleTimeClick(time) {
    setSelectedTime(time);
  }

  function handleNext() {
    if (!selectedDay || !selectedTime) return;
    const text = formatSelection(currentYear, currentMonth, selectedDay, selectedTime);
    alert(`Переход к следующему шагу\n\nВыбрано: ${text}`);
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
