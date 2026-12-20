import { formatSelection } from '../data/date';

export default function SelectionBar({
  year,
  month,
  selectedDay,
  selectedTime,
  onNext
}) {
  const text = formatSelection(year, month, selectedDay, selectedTime);
  const canProceed = Boolean(selectedDay && selectedTime);

  return (
    <div className="selection-bar">
      <div className="selection-bar__info">
        <span className="selection-bar__label">Выбрано:</span>
        <span className="selection-bar__value">{text}</span>
      </div>

      <button
        className="btn btn--primary"
        type="button"
        disabled={!canProceed}
        onClick={onNext}
      >
        Далее
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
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
