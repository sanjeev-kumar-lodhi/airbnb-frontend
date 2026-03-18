import { FaHeart, FaRegUserCircle, FaGlobe } from "react-icons/fa";
import { BsSuitcaseLg } from "react-icons/bs";
import { IoChatbubbleOutline } from "react-icons/io5";
import { FiSettings } from "react-icons/fi";
import styles from "./ProfileMenu.module.css";

const ProfileMenu = () => {
  return (
    <div className={styles.menu}>

      <div className={styles.item}><FaHeart/> Wishlists</div>
      <div className={styles.item}><BsSuitcaseLg/> Trips</div>
      <div className={styles.item}><IoChatbubbleOutline/> Messages</div>
      <div className={styles.item}><FaRegUserCircle/> Profile</div>

      <div className={styles.divider}></div>

      <div className={styles.item}><FiSettings/> Account settings</div>
      <div className={styles.item}><FaGlobe/> Languages & currency</div>
      <div className={styles.item}>Help Centre</div>

      <div className={styles.divider}></div>

      <div className={styles.hostSection}>
        <div>
          <p className={styles.hostTitle}>Become a host</p>
          <p className={styles.hostDesc}>
            It’s easy to start hosting and earn extra income.
          </p>
        </div>
      </div>

      <div className={styles.item}>Refer a host</div>
      <div className={styles.item}>Find a co-host</div>

      <div className={styles.divider}></div>

      <div className={styles.item}>Log out</div>

    </div>
  );
};

export default ProfileMenu;