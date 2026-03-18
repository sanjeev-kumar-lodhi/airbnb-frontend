import styles from "./Header.module.css";
import Logo from "./Logo";
import MenuCenter from "./MenuCenter";
import MenuRight from "./MenuRight";
import LargeSearchBar from "./LargeSearchBar";
import { useEffect, useState } from "react";
import SmallSearchBar from "./SmallSearchBar";
import { useSearchParams } from "react-router-dom";
import { format } from "date-fns";

const Header = ({ variant = "home" }) => {
  const [params] = useSearchParams();

  const location = params.get("location");
  const checkIn = params.get("checkIn");
  const checkOut = params.get("checkOut");
  const guests = params.get("guests");
  const infants = params.get("infants");

  const dateText =
    checkIn && checkOut
      ? `${format(new Date(checkIn), "d MMM")} – ${format(
          new Date(checkOut),
          "d MMM"
        )}`
      : "Any week";

  const guestText = guests ? `${guests} guests` : "Add guests";

  const [hideSearch, setHideSearch] = useState(false);
   useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > 10) {
        setHideSearch(true);
      } else {
        setHideSearch(false);
      }

    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

   

  return (
    <div className={`${styles.header} ${
        variant === "room" ? styles.scrollHeader : styles.fixedHeader
      }`}>

      <div className={styles.topNavbar}>
        <Logo />
        {variant === "home" && !hideSearch && <MenuCenter />}

        {variant === "home" && hideSearch && <SmallSearchBar />}

        {variant === "search" && <SmallSearchBar location={location} dateText={dateText} guestText={guestText} />}

        {variant === "room"  && <SmallSearchBar />}

        <MenuRight />
      </div>
       {variant === "home" && !hideSearch && <LargeSearchBar />}

    </div>
  );
};

export default Header;