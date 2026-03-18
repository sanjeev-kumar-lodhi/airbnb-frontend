import styles from "./Header.module.css";
import { FaAirbnb } from "react-icons/fa";
const Logo = () => {
  return (
    <div className={styles.logo}>
      <div>
        <FaAirbnb className={styles.logoIcon} />
      </div>
      <div>
        <h1 className={styles.logoText}>airbnb</h1>
      </div>
    </div>
  );
};

export default Logo;
