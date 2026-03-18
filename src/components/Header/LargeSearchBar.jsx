import styles from "./Header.module.css";
import DestinationDropdown from "./DestinationDropdown/DestinationDropdown";
import DatePicker from "./DatePicker/DatePicker";
import GuestSelector from "./GuestSelector/GuestSelector";
import { useState, useEffect } from "react";
import { IoSearchSharp } from "react-icons/io5";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
const LargeSearchBar = () => {
  const [activeSection, setActiveSection] = useState(null);

  useEffect(() => {
    const handleClickOutside = () => {
      setActiveSection(null);
    };

    document.addEventListener("click", handleClickOutside);

    return () => document.removeEventListener("click", handleClickOutside);
  }, []);
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [guests, setGuests] = useState({
    adults: 0,
    children: 0,
    infants: 0,
    pets: 0,
  });

  const navigate = useNavigate();
  const handleSearch = () => {
    const totalGuests = guests.adults + guests.children;

    const location = destination || "nearby";

    const checkInDate = checkIn ? checkIn.toISOString().split("T")[0] : "";

    const checkOutDate = checkOut ? checkOut.toISOString().split("T")[0] : "";

    navigate(
      `/search?location=${location}&checkIn=${checkInDate}&checkOut=${checkOutDate}&guests=${totalGuests}&infants=${guests.infants}`,
    );
  };
  const totalGuests = guests.adults + guests.children;

  let guestText = "";

  if (totalGuests > 0) {
    if (totalGuests >= 16) {
      guestText = "16+ guests";
    } else {
      guestText = `${totalGuests} guests`;
    }

    if (guests.infants > 0) {
      guestText += `, ${guests.infants} inf...`;
    }
  }
  guestText = `${totalGuests} ${totalGuests === 1 ? "guest" : "guests"}`;
  return (
    <div
      className={`${styles.searchContainer} ${
        activeSection ? styles.containerActive : ""
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      <div
        className={`${styles.searchItem} ${
          activeSection === "destination" ? styles.active : ""
        }`}
        onClick={() => setActiveSection("destination")}
      >
        <div className={styles.displayInColumn}>
          <span className={styles.label}>Where</span>
          <div className={styles.inputWrapper}>
            <input
              placeholder="Search destinations"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
            {destination && (
              <span
                className={styles.clearBtn}
                onClick={(e) => {
                  e.stopPropagation(); // prevents parent click
                  setDestination("");
                }}
              >
                ✕
              </span>
            )}
          </div>
        </div>
      </div>
      <div className={styles.divider}></div>
      <div
        className={`${styles.searchItem} ${
          activeSection === "calendar" ? styles.active : ""
        }`}
        onClick={() =>
          setActiveSection((prev) => (prev === "calendar" ? null : "calendar"))
        }
      >
        <div className={styles.displayInColumn}>
          <span className={styles.label}>When</span>
          <div className={styles.inputWrapper}>
            <span>
              {checkIn && checkOut
                ? `${format(checkIn, "d MMM")} - ${format(checkOut, "d MMM")}`
                : "Add dates"}
            </span>
            {checkIn && checkOut && (
              <span
                className={styles.clearBtn}
                onClick={(e) => {
                  e.stopPropagation(); // prevents parent click
                  setCheckIn(null);
                  setCheckOut(null);
                }}
              >
                ✕
              </span>
            )}
          </div>
        </div>
      </div>
      <div className={styles.divider}></div>
      <div
        className={`${styles.searchItem} ${
          activeSection === "guests" ? styles.active : ""
        }`}
        onClick={() =>
          setActiveSection((prev) => (prev === "guests" ? null : "guests"))
        }
      >
        <div>
          <div className={styles.label}>Who</div>

          <div className={styles.inputWrapper}>
            <div>{totalGuests > 0 ? guestText : "Add guests"}</div>
            {guestText > 1 && (
              <span
                className={styles.clearBtn}
                onClick={(e) => {
                  e.stopPropagation(); // prevents parent click
                  setGuests({
                    adults: 1,
                    children: 0,
                    infants: 0,
                    pets: 0,
                  });
                }}
              >
                ✕
              </span>
            )}
          </div>
        </div>
        <div className={styles.searchBtn}>
          <span>
            <IoSearchSharp className={styles.searchIcon} />
          </span>
          {activeSection && (
            <span
              className={styles.searchText}
              onClick={(e) => {
               
                handleSearch();
              }}
            >
              {" "}
              Search
            </span>
          )}
        </div>
      </div>
      {activeSection === "destination" && (
        <DestinationDropdown
          destination={destination}
          setDestination={setDestination}
          closeDropdown={() => setActiveSection(null)}
        />
      )}
      {activeSection === "calendar" && (
        <DatePicker
          checkIn={checkIn}
          checkOut={checkOut}
          setCheckIn={setCheckIn}
          setCheckOut={setCheckOut}
        />
      )}
      {activeSection === "guests" && (
        <GuestSelector guests={guests} setGuests={setGuests} />
      )}
    </div>
  );
};

export default LargeSearchBar;
