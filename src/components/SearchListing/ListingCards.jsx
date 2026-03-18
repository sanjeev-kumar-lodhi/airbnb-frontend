import styles from "./ListingCards.module.css";
import ListingCard from "./ListingCard";

const ListingCards = ({listings,activeListing,setActiveListing}) => {

  return (
    <div className={styles.roomContainer}>
      {listings.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          isActive={activeListing === listing.id}
          onHover={() => setActiveListing(listing.id)}
        />
      ))}
    </div>
  );
};

export default ListingCards;
