import styles from "./Header.module.css";
import { FiMenu } from "react-icons/fi";
import ProfileMenu from "../ProfileMenu/ProfileMenu";
import { useState } from "react";


const MenuRight = () => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <div className={styles.menuRight}>

      <span className={styles.switchHosting}>Switch to hosting</span>

      <div className={styles.profileCircle}>S</div>

      <div className={`${styles.menuCircle} position-relative`} onClick={() => setShowMenu(!showMenu)}>
        <FiMenu />

        <span
          className="position-absolute bg-danger border border-white rounded-circle"
          style={{
            width: "10px",
            height: "10px",
            top: "1px",
            right: "1px",
          }}
        ></span>

      </div>
      {showMenu && <ProfileMenu />}

    </div>
  );
};

export default MenuRight;