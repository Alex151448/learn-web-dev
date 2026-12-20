import { buildCalendarGrid, isDateSelectable } from '../data/date';

export default function CalendarGrid({
  year,
  month,
  selectedDay,
  today,
  onDayClick
}) {
  const cells = buildCalendarGrid(year, month);

  return (
    <>
      <div className="calendar__weekdays">
        <span>Пн</span>
        <span>Вт</span>
        <span>Ср</span>
        <span>Чт</span>
        <span>Пт</span>
        <span>Сб</span>
        <span>Вс</span>
      </div>

      <div className="calendar__days">
        {cells.map((cell, index) => {
          if (!cell.isCurrentMonth || cell.day === null) {
            return (
              <button
                key={`empty-${index}`}
                className="calendar__day calendar__day--empty"
                type="button"
                disabled
              />
            );
          }

          const selectable = isDateSelectable(cell.day, month, year, today);
          const isSelected = selectedDay === cell.day;
          const isToday =
            cell.day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear();

          const classes = ['calendar__day'];
          if (!selectable) classes.push('calendar__day--disabled');
          if (isSelected) classes.push('calendar__day--selected');
          if (isToday) classes.push('calendar__day--today');

          return (
            <button
              key={cell.day}
              className={classes.join(' ')}
              type="button"
              disabled={!selectable}
              onClick={() => onDayClick(cell.day)}
            >
              {cell.day}
            </button>
          );
        })}
      </div>
    </>
  );
}
