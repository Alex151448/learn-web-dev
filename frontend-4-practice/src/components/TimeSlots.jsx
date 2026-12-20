import { MONTHS_GENITIVE } from '../data/date';

export default function TimeSlots({
  year,
  month,
  selectedDay,
  selectedTime,
  slots,
  loading,
  error,
  onTimeClick,
}) {
  const monthName = selectedDay != null ? MONTHS_GENITIVE[month] : '';

  return (
    <section className="slots-section">
      <h2 className="slots-section__title">
        {selectedDay != null
          ? `Свободное время на ${selectedDay} ${monthName}`
          : 'Свободное время'}
      </h2>
      <p className="slots-section__hint">Выберите удобный слот</p>

      {loading && (
        <div className="slots-status">
          <div className="slots-status__spinner" />
          <p>Загрузка слотов…</p>
        </div>
      )}

      {!loading && error && (
        <div className="slots-status slots-status--error">
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && selectedDay == null && (
        <p className="slots-section__hint">Сначала выберите дату</p>
      )}

      {!loading && !error && selectedDay != null && (
        <div className="slots-grid">
          {slots.map((slot) => {
            const classes = ['slot'];
            if (!slot.available) {
              classes.push('slot--busy');
            } else if (selectedTime === slot.time) {
              classes.push('slot--selected');
            }

            return (
              <button
                key={slot.time}
                className={classes.join(' ')}
                type="button"
                disabled={!slot.available}
                onClick={() => onTimeClick(slot.time)}
              >
                {slot.time}
              </button>
            );
          })}
        </div>
      )}

      <SlotsLegend />
    </section>
  );
}

function SlotsLegend() {
  return (
    <div className="slots-legend">
      <span className="slots-legend__item">
        <span className="slots-legend__dot slots-legend__dot--free" />
        Свободно
      </span>
      <span className="slots-legend__item">
        <span className="slots-legend__dot slots-legend__dot--busy" />
        Занято
      </span>
      <span className="slots-legend__item">
        <span className="slots-legend__dot slots-legend__dot--selected" />
        Выбрано
      </span>
    </div>
  );
}
