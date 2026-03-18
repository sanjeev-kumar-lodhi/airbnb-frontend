import styles from "./RoomHeader.module.css";

const RoomHeader = ({ room }) => {

  return (
    <div className={styles.container}>

      {/* property type */}
      <h2 className={styles.title}>
        {room.propertyType} in {room.city}, {room.country}
      </h2>

      {/* guest details */}
      <p className={styles.details}>
        {room.guests} guests · {room.bedrooms} bedroom · {room.beds} bed · {room.bathrooms} bathroom
      </p>

    </div>
  );

};

export default RoomHeader;