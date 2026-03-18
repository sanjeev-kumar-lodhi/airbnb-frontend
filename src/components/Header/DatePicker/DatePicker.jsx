import { useState } from "react";
import { addMonths,format } from "date-fns";
import styles from "./DatePicker.module.css";
import Calendar from "./Calendar.jsx";
import { FaAngleLeft,FaAngleRight } from "react-icons/fa6";

import useSearchData from "../../../hooks/useSearchDate.js";

const DatePicker = ({ checkIn, checkOut, inline = false }) => {
  const { updateSearch } = useSearchData();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const nextMonth = addMonths(currentMonth, 1);
  const goNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const goPrevMonth = () => {
    setCurrentMonth(addMonths(currentMonth, -1));
  };
  const isPrevDisabled =
    currentMonth.getMonth() === new Date().getMonth() &&
    currentMonth.getFullYear() === new Date().getFullYear();

  const handleSelectDate = (date) => {
  const formatted = format(date, "yyyy-MM-dd");

  if (!checkIn || (checkIn && checkOut)) {
    updateSearch({
      checkIn: formatted,
      checkOut: null,
    });
  } else if (new Date(date) > new Date(checkIn)) {
    updateSearch({
      checkOut: formatted,
    });
  } else {
    updateSearch({
      checkIn: formatted,
      checkOut: null,
    });
  }
};
  return (
    <div className={inline ? styles.inlineCalendar : styles.popupCalendar}>
      <div className={styles.calendarHeader}>
        <span
          onClick={goPrevMonth}
          disabled={isPrevDisabled}
          className={styles.navBtn}
        >
          <FaAngleLeft/>
        </span>

        <span onClick={goNextMonth} className={styles.navBtn}>
          <FaAngleRight/>
        </span>
      </div>
      <div className={styles.calendarContainer}>
        <Calendar
          month={currentMonth}
          checkIn={checkIn}
          checkOut={checkOut}
          onSelectDate={handleSelectDate}
        />

        <Calendar
          month={nextMonth}
          checkIn={checkIn}
          checkOut={checkOut}
          onSelectDate={handleSelectDate}
        />
      </div>
    </div>
  );
};

export default DatePicker;
