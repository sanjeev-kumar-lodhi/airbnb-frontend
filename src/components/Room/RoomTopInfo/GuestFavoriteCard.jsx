import styles from './GuestFavoriteCard'
import { FaStar } from "react-icons/fa";
import { GiLaurelsTrophy } from "react-icons/gi";

const GuestFavoriteCard = ({ room }) => {
  return (
    <div className={styles.card}>

      {/* left icon */}
      <div className={styles.icon}>
        <GiLaurelsTrophy />
      </div>

      {/* center text */}
      <div className={styles.center}>
        <p className={styles.title}>Guest favourite</p>
        <p className={styles.subtitle}>
          One of the most loved homes on Airbnb, according to guests
        </p>
      </div>

      {/* rating */}
      <div className={styles.rating}>
        <span className={styles.score}>{room.rating}</span>

        <div className={styles.stars}>
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
        </div>

        <span className={styles.reviews}>
          {room.reviews} Reviews
        </span>
      </div>

    </div>
  );
};

export default GuestFavoriteCard;