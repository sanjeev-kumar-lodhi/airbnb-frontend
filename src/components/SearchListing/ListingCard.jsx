import { useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import styles from "./ListingCards.module.css";

const listingCard = ({ listing, isActive, onHover }) => {
   const navigate = useNavigate();
  const [params] = useSearchParams();

  const location = params.get("location");
  const checkIn = params.get("checkIn");
  const checkOut = params.get("checkOut");
  const guests = params.get("guests");
  const infants = params.get("infants");

 const handleNavigate = () => {
    navigate(
      `/room/${listing.id}?location=${location}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}&infants=${infants}`
    );
  };
  const [index, setIndex] = useState(0);

  const prevImage = () => {
    setIndex(index === 0 ? listing.images.length - 1 : index - 1);
  };

  const nextImage = () => {
    setIndex(index === listing.images.length - 1 ? 0 : index + 1);
  };

  return (
    <div onMouseEnter={onHover} onClick={handleNavigate}>
      <div className={styles.imageContainer}>
        <img src={listing.images[index]} alt={listing.title} />

        <button
          className={styles.left}
          onClick={(e) => {
            e.stopPropagation();
            prevImage();
          }}
        >
          ‹
        </button>
        <button
          className={styles.right}
          onClick={(e) => {
            e.stopPropagation();
            nextImage();
          }}
        >
          ›
        </button>
        <div className={styles.dots}>
          {listing.images.map((_, i) => (
            <span
              key={i}
              className={i === index ? styles.activeDot : styles.dot}
            />
          ))}
        </div>

        <div className={styles.badge}>Guest favourite</div>
        <div className={styles.heart}>♡</div>
      </div>

      <div className={styles.content}>
        <div className={styles.titleRow}>
          <h3>{listing.title}</h3>
          <span className={styles.rating}>
            ★ {listing.rating} ({listing.reviews})
          </span>
        </div>

        <p className={styles.subtitle}>{listing.subtitle}</p>
        <p className={styles.subtitle}>{listing.beds}</p>
        <p className={styles.subtitle}>check-in check-out available dates</p>

        <p className={styles.price}>
          <span className={styles.oldPrice}>₹{listing.oldPrice}</span>
          <span className={styles.newPrice}> ₹{listing.newPrice}</span>
          <span className={styles.subtitle}> for no of nights</span>
        </p>
      </div>
    </div>
  );
};

export default listingCard;
