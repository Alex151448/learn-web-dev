import { MONTHS_NOMINATIVE } from '../data/date';

export default function CalendarHeader({ year, month, onPrev, onNext }) {
  return (
    <div className="calendar__header">
      <button
        className="calendar__nav-btn"
        type="button"
        aria-label="Предыдущий месяц"
        onClick={onPrev}
      >
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
          <path
            d="M12.5 15L7.5 10L12.5 5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <h2 className="calendar__month">
        {MONTHS_NOMINATIVE[month]} {year}
      </h2>

      <button
        className="calendar__nav-btn"
        type="button"
        aria-label="Следующий месяц"
        onClick={onNext}
      >
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
          <path
            d="M7.5 5L12.5 10L7.5 15"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
