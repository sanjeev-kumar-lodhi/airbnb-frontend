import styles from "./HostSection.module.css";

const HostSection = ({ room }) => {

  const host = room.host;

  return (
    <div className={styles.container}>

      <h2 className={styles.title}>
        Meet your host
      </h2>

      <div className={styles.card}>

        {/* LEFT */}
        <div className={styles.left}>

          <img
            src={host.avatar}
            alt={host.name}
            className={styles.avatar}
          />

          <h3>{host.name}</h3>

          {host.isSuperhost && (
            <p className={styles.badge}>
              Superhost
            </p>
          )}

        </div>

        {/* RIGHT */}
        <div className={styles.right}>

          <p>
            <strong>{host.yearsHosting}</strong> hosting
          </p>

          <p>
            Response rate: {host.responseRate}
          </p>

          <p>
            Response time: {host.responseTime}
          </p>

          <button className={styles.btn}>
            Message host
          </button>

        </div>

      </div>

    </div>
  );

};

export default HostSection;