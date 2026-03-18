import styles from "./HostPreview.module.css";

const HostPreview = ({ room }) => {

  return (
    <div className={styles.container}>

      {/* LEFT SIDE */}
      <div className={styles.left}>

        <img
          src={room.host.avatar}
          alt={room.host.name}
          className={styles.avatar}
        />

        <div>
          <h3 className={styles.name}>
            Stay with {room.host.name}
          </h3>

          <p className={styles.info}>
            {room.host.isSuperhost && "Superhost · "}
            {room.host.hostingDuration}
          </p>
        </div>

      </div>

    </div>
  );

};

export default HostPreview;