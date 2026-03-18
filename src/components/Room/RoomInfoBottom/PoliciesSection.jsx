import styles from "./PoliciesSection.module.css";

const PoliciesSection = ({ room }) => {

  const policies = room.policies;

  return (
    <div className={styles.container}>

      <h2 className={styles.title}>
        Things to know
      </h2>

      <div className={styles.grid}>

        {/* House Rules */}
        <div className={styles.section}>
          <h4>House rules</h4>

          {policies.houseRules.map((item,i)=>(
            <p key={i}>{item}</p>
          ))}

          <button className={styles.link}>
            Show more
          </button>
        </div>

        {/* Safety */}
        <div className={styles.section}>
          <h4>Safety & property</h4>

          {policies.safety.map((item,i)=>(
            <p key={i}>{item}</p>
          ))}

          <button className={styles.link}>
            Show more
          </button>
        </div>

        {/* Cancellation */}
        <div className={styles.section}>
          <h4>Cancellation policy</h4>

          {policies.cancellation.map((item,i)=>(
            <p key={i}>{item}</p>
          ))}

          <button className={styles.link}>
            Show more
          </button>
        </div>

      </div>

    </div>
  );
};

export default PoliciesSection;