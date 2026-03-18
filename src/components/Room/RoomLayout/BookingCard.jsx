import styles from './BookingCard.module.css';
import { format } from "date-fns";
import useSearchData from '../../../hooks/useSearchDate';
import useBookingData from '../../../hooks/useBookingData';
const BookingCard = ({room}) => {
  const {guests,infants,pets} = useSearchData();
 const { nights, totalPrice, formattedCheckIn, formattedCheckOut } =
  useBookingData();
  const guestText = `${guests} guest${guests > 1 ? "s" : ""}`;
  const infantText = `${infants} infants${infants > 1 ? "" : ""}`;
  const petText = `${pets} pet${pets > 1 ? "s" : ""}`;

  return (
    <>
      <div className={styles.card} id="booking-card">

     
        <div className={styles.priceRow}>
          <span className={styles.oldPrice}>₹{totalPrice*5/4}</span>
          <span className={styles.newPrice}> ₹{totalPrice}</span>
          <span className={styles.nights}>
            {" "}for {nights || 1} nights
          </span>
        </div>

       
        <div className={styles.box}>
          <div className={styles.row}>
            <div>
              <p>CHECK-IN</p>
              <span>{formattedCheckIn}</span>
            </div>

            <div>
              <p>CHECKOUT</p>
              <span>{formattedCheckOut}</span>
            </div>
          </div>

          <div className={styles.guests}>
            <p>GUESTS</p>
            <span>{`${guestText}, ${infantText},${petText}`}</span>
          </div>
        </div>

      
        <div className={styles.cancellation}>
          Free cancellation before 12 April
        </div>

       
        <button className={styles.reserve}>
          Reserve
        </button>

        <p className={styles.note}>
          You won't be charged yet
        </p>
      </div>

     
      <div className={styles.report}>
        🚩 <span>Report this listing</span>
      </div>
    </>
  );
};

export default BookingCard;