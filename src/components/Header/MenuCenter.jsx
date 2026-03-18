import styles from "./Header.module.css";
import homeIcon from "../../assets/icons/homeIcon.png";
import serviceIcon from "../../assets/icons/serviceIcon.png";
import experiencesIcon from "../../assets/icons/experiencesIcon.png";
import { useState } from "react";

const MenuCenter = () => {
  const [activeMenu, setActiveMenu] = useState("homes");
  return (
    <div className={styles.menuCenter}>
      <div
        className={`${styles.menuItem} ${
          activeMenu === "homes" ? styles.menuActive : ""
        }`}
        onClick={() => setActiveMenu("homes")}
      >
        <img src={homeIcon} className={styles.menuIcon} />
        <span>Homes</span>
      </div>

      <div
        className={`${styles.menuItem} ${
          activeMenu === "expericences" ? styles.menuActive : ""
        }`}
        onClick={() => setActiveMenu("expericences")}
      >
        <img src={experiencesIcon} className={styles.menuIcon} />
        <span>Experiences</span>
      </div>

      <div
        className={`${styles.menuItem} ${
          activeMenu === "services" ? styles.menuActive : ""
        }`}
        onClick={() => setActiveMenu("services")}
      >
        <img src={serviceIcon} className={styles.menuIcon} />
        <span>Services</span>
      </div>
    </div>
  );
};

export default MenuCenter;
