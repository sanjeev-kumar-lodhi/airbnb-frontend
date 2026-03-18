import ListingCards from "../../components/SearchListing/ListingCards";
import styles from "./SearchResultPage.module.css";
import MapView from "../../components/Map/MapView";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import listings from "./Listings";

import { useEffect } from "react";



const SearchResultPage = () => {
  const [params] = useSearchParams();

const location = params.get("location");
const checkIn = params.get("checkIn");
const checkOut = params.get("checkOut");
const guests = params.get("guests");
const infants = params.get("infants");
  const [activeListing, setActiveListing] = useState(null);
  const [visibleListings, setVisibleListings] = useState(listings);
  const [selectedListing, setSelectedListing] = useState(null);
  
  useEffect(() => {

  let filtered = listings;

  // if (location && location !== "nearby") {
  //   filtered = filtered.filter(listing =>
  //     listing.location.toLowerCase().includes(location.toLowerCase())
  //   );
  // }

  // setVisibleListings(filtered);

}, [location]);
  return (
    <div className={styles.page}>
      

      <div className={styles.content}>
        {/* listings */}
        <div className={styles.listings}>
          <h2
            className={styles.heading}
          >{`${listings.length} homes within map area`}</h2>

          <ListingCards
            listings={visibleListings}
            activeListing={activeListing}
            setActiveListing={setActiveListing}
          />
        </div>

        {/* map */}
        <div className={styles.map}>
          <MapView
            listings={visibleListings}
            setVisibleListings={setVisibleListings}
            activeListing={activeListing}
            selectedListing={selectedListing}
            setSelectedListing={setSelectedListing}
          />
        </div>
      </div>
    </div>
  );
};

export default SearchResultPage;
