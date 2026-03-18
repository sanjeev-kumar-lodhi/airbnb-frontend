import styles from "./Header.module.css";
import { IoSearchSharp } from "react-icons/io5";
import homeIcon from "../../assets/icons/homeIcon.png";
const SmallSearchBar = ({ location, dateText, guestText }) => {
  const locationText = location || "Anywhere";
  const dateDisplay = dateText || "Any week";
  const guestDisplay = (guestText != 0 && guestText) || "Add guests";

  return (
    <div className={styles.smallSearchBar}>
      <img src={homeIcon} alt="" className={styles.smallSearchHomeIcon} />

      <span className={styles.location}>{locationText}</span>
      <span className={styles.smallDivider}></span>

      <span>{dateDisplay}</span>
      <span className={styles.smallDivider}></span>

      <span className={styles.guests}>{guestDisplay}</span>

      <button className={styles.smallSearchBtn}>
        <IoSearchSharp />
      </button>
    </div>
  );
};
export default SmallSearchBar;
