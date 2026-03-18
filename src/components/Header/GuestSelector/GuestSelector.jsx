import { useState } from "react";
import { GoPlus } from "react-icons/go";
import { FiMinus } from "react-icons/fi";
import styles from "./GuestSelector.module.css";

const Counter = ({
  title,
  sub,
  value,
  onMinus,
  onPlus,
  disableMinus,
  disablePlus,
}) => {
  return (
    <div className={styles.row}>
      <div>
        <p className={styles.title}>{title}</p>
        <p className={styles.sub}>{sub}</p>
      </div>

      <div className={styles.counter}>
        <button
          className={styles.btn}
          onClick={onMinus}
          disabled={disableMinus}
        >
          <FiMinus />
        </button>

        <span className={styles.value}>{value}</span>

        <button className={styles.btn} onClick={onPlus} disabled={disablePlus}>
          <GoPlus />
        </button>
      </div>
    </div>
  );
};

const GuestSelector = ({ guests, setGuests }) => {
  const { adults, children, infants, pets } = guests;

  const totalGuests = adults + children;
  const update = (field, value) => {
    setGuests((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className={styles.guestPopup}>
      <Counter
        title="Adults"
        sub="Ages 13 or above"
        value={adults}
        onMinus={() => update("adults", adults - 1)}
        onPlus={() => update("adults", adults + 1)}
        disableMinus={adults === 0}
        disablePlus={totalGuests >= 16}
      />

      <Counter
        title="Children"
        sub="Ages 2–12"
        value={children}
        onMinus={() => update("children", children - 1)}
        onPlus={() => update("children", children + 1)}
        disableMinus={children === 0}
        disablePlus={totalGuests >= 16}
      />

      <Counter
        title="Infants"
        sub="Under 2"
        value={infants}
        onMinus={() => update("infants", infants - 1)}
        onPlus={() => update("infants", infants + 1)}
        disableMinus={infants === 0}
        disablePlus={infants >= 5}
      />

      <Counter
        title="Pets"
        sub="Bringing a service animal?"
        value={pets}
        onMinus={() => update("pets", pets - 1)}
        onPlus={() => update("pets", pets + 1)}
        disableMinus={pets === 0}
        disablePlus={pets >= 5}
      />
    </div>
  );
};

export default GuestSelector;
