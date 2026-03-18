import RoomMap from "./RoomMap";
import styles from "./MapSection.module.css";

const MapSection = ({ room }) => {

  return (
    <div className={styles.container} id="location">

      <h2>Where you'll be</h2>

      <p className={styles.location}>
        {room.city}, {room.country}
      </p>

      <RoomMap
        lat={room.lat}
        lng={room.lng}
      />

      <div className={styles.neighbourhood}>
        <h4>Neighbourhood highlights</h4>
        <p>{room.neighbourhood}</p>
      </div>

    </div>
  );
};

export default MapSection;