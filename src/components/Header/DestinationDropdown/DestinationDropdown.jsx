import styles from "./DestinationDropdown.module.css";

function DestinationDropdown({ destination, setDestination, closeDropdown }) {
  const cities = [
    {
      icon: "📍",
      city: "Nearby",
      desc: "Find what's around you",
    },
    {
      icon: "🏞️",
      city: "Bhopal, Madhya Pradesh",
      desc: "Because your wishlist has stays in Bhopal",
    },
    {
      icon: "🏛️",
      city: "New Delhi, Delhi",
      desc: "For sights like India Gate",
    },
    {
      icon: "🌉",
      city: "London, United Kingdom",
      desc: "For its bustling nightlife",
    },
    {
      icon: "🏖️",
      city: "North Goa, Goa",
      desc: "Popular beach destination",
    },
    {
      icon: "🏙️",
      city: "Pune, Maharashtra",
      desc: "For sights like Dagdusheth Temple",
    },
    {
      icon: "🌆",
      city: "Mumbai, Maharashtra",
      desc: "For its top-notch dining",
    },
  ];

  const filteredCities = cities.filter((item) =>
    item.city.toLowerCase().includes(destination.toLowerCase()),
  );
  return (
    <div className={styles.dropdown}>
      <p className={styles.title}>Suggested destinations</p>

      {filteredCities.map((item, index) => (
        <div
          className={styles.item}
          key={index}
          onClick={() => {
            setDestination(item.city);
            closeDropdown();
          }}
        >
          <div className={styles.icon}>{item.icon}</div>

          <div>
            <div className={styles.city}>{item.city}</div>
            <div className={styles.desc}>{item.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DestinationDropdown;
