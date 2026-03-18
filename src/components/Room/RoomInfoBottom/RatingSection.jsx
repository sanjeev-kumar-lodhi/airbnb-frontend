import styles from "./RatingSection.module.css";
import { FaStar } from "react-icons/fa";

const RatingSection = ({ room }) => {

  return (
    <div className={styles.container} id="reviews">

      {/* overall rating */}
      <div className={styles.header}>
        <FaStar className={styles.star}/>
        <span className={styles.score}>{room.rating}</span>
        <span className={styles.reviews}>
          · {room.reviews} reviews
        </span>
      </div>

      {/* rating categories */}
      <div className={styles.grid}>

        {room.ratingBreakdown.map((item,index)=>(
          <div key={index} className={styles.row}>

            <span className={styles.label}>
              {item.category}
            </span>

            <div className={styles.barContainer}>
              <div
                className={styles.bar}
                style={{width:`${item.score * 20}%`}}
              ></div>
            </div>

            <span className={styles.value}>
              {item.score}
            </span>

          </div>
        ))}

      </div>

    </div>
  );

};

export default RatingSection;