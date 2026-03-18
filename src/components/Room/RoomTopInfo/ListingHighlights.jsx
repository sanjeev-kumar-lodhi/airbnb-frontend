import styles from "./ListingHighlights.module.css";
import { FaDoorOpen } from "react-icons/fa";
import { FaPaw } from "react-icons/fa";
import { FaBed } from "react-icons/fa";


const ListingHighlights = ({ room }) => {
  const highlights= [
    {
      icon: <FaDoorOpen />,
      title: "Self check-in",
      desc: "Check yourself in with the lockbox.",
    },

    {
      icon: <FaPaw />,
      title: "Furry friends welcome",
      desc: "Bring your pets along for the stay.",
    },

    {
      icon: <FaBed />,
      title: "Room in a rental unit",
      desc: "Your own room in a home, plus access to shared spaces.",
    },
  ];

  return (
    <div className={styles.container}>
      {highlights.map((item, index) => (
        <div key={index} className={styles.item}>
          <div className={styles.icon}>{item.icon}</div>

          <div className={styles.text}>
            <p className={styles.title}>{item.title}</p>

            <p className={styles.desc}>{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListingHighlights;
