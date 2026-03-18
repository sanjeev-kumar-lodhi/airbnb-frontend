import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  isSameDay,
  isAfter,
  isBefore,
} from "date-fns";

import styles from "./DatePicker.module.css";

const Calendar = ({ month, checkIn, checkOut, onSelectDate }) => {
  const startMonth = startOfMonth(month);
  const endMonth = endOfMonth(month);

  
  const days = eachDayOfInterval({
    start: startMonth,
    end: endMonth,
  });

  const isInRange = (day) => {
    if (!checkIn || !checkOut) return false;
    return isAfter(day, checkIn) && isBefore(day, checkOut);
  };

  return (
    <div className={styles.calendar}>
      
      <h3>{format(month, "MMMM yyyy")}</h3>

      <div className={styles.week}>
        <span>S</span>
        <span>M</span>
        <span>T</span>
        <span>W</span>
        <span>T</span>
        <span>F</span>
        <span>S</span>
      </div>

      <div className={styles.days}>
        {days.map((day) => {
          const isCheckIn = checkIn && isSameDay(day, checkIn);
          const isCheckOut = checkOut && isSameDay(day, checkOut);

          return (
            <div
              key={day}
              className={`
                ${styles.day}
                ${isCheckIn ? styles.start : ""}
${isCheckOut ? styles.end : ""}
                ${isInRange(day) ? styles.range : ""}
              `}
              onClick={() => onSelectDate(day)}
            >
              {format(day, "d")}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
