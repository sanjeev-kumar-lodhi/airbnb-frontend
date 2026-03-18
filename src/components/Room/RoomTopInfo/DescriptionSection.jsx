import { useState } from "react";
import styles from "./DescriptionSection.module.css";

const DescriptionSection = ({ room }) => {

  const [expanded, setExpanded] = useState(false);

  const textLimit = 180;

  const shortText = room.description.slice(0, textLimit);

  return (
    <div className={styles.container}>

      <h3 className={styles.title}>
        About the space
      </h3>

      <p className={styles.description}>
        {expanded ? room.description : `${shortText}...`}
      </p>

      {room.description.length > textLimit && (
        <button
          className={styles.showMore}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : "Show more"}
        </button>
      )}

    </div>
  );

};

export default DescriptionSection;