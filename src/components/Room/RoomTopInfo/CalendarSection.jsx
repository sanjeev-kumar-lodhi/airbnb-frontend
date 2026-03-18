import DatePicker from "../../Header/DatePicker/DatePicker";
import styles from "./CalendarSection.module.css";
import useSearchData from "../../../hooks/useSearchDate";
import useBookingData from "../../../hooks/useBookingData";

const CalendarSection = () => {
  const {location,checkIn,checkOut} =useSearchData();
  const {nights} = useBookingData();
  

  return (
    <div className={styles.container} id="calendar">
      <h2>
        {nights} nights in {location}
      </h2>

      <p className={styles.dateText}>
        {checkIn} – {checkOut}
      </p>

      <DatePicker
        checkIn={checkIn}
        checkOut={checkOut}
        inline={true}
      />
    </div>
  );
};

export default CalendarSection;
