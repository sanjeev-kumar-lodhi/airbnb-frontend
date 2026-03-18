import styles from "./StickyHeader.module.css";
import useBookingData from "../../../hooks/useBookingData";

const StickyHeader = ({ showMiniBooking, rating , reviews}) => {
  const { totalPrice, nights } = useBookingData();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });
  };


  return (
    <div className={styles.header}>

      <div className={styles.nav}>
        <span onClick={() => scrollTo("photos")}>Photos</span>
        <span onClick={() => scrollTo("amenities")}>Amenities</span>
        <span onClick={() => scrollTo("reviews")}>Reviews</span>
        <span onClick={() => scrollTo("location")}>Location</span>
      </div>

      {showMiniBooking && (
    <div className={styles.miniBooking}>
      <div className={styles.price}>
        <span className={styles.newPrice}>₹{totalPrice}</span>
        <span className={styles.nights}> for {nights} nights</span>
      </div>

      <div className={styles.rating}>
        ⭐ {rating} · {reviews} reviews
      </div>

      <button className={styles.reserve}>Reserve</button>
    </div>
  )}

    </div>
  );
};

export default StickyHeader;