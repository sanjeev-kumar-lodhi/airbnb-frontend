import styles from "./Amenities.module.css";

const Amenities = ({ room }) => {

  const visibleAmenities = room.amenities.slice(0,8);

  return (
    <div className={styles.container}  id="amenities">

      <h2 className={styles.title}>
        What this place offers
      </h2>

      <div className={styles.grid}>

        {visibleAmenities.map((item,index)=>(
          <div key={index} className={styles.item}>

            <span className={styles.icon}>
              {item.icon}
            </span>

            <span className={styles.name}>
              {item.name}
            </span>

          </div>
        ))}

      </div>

      {room.amenities.length > 8 && (
        <button className={styles.showBtn}>
          Show all {room.amenities.length} amenities
        </button>
      )}

    </div>
  );

};

export default Amenities;