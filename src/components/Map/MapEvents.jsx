import { useMap } from "react-leaflet";
import { useEffect } from "react";


const MapEvents = ({ listings, setVisibleListings }) => {

  const map = useMap();

  useEffect(()=>{

    const updateListings = () => {

      const bounds = map.getBounds();

      const filtered = listings.filter(listing => {

        return bounds.contains([listing.lat, listing.lng]);

      });

      setVisibleListings(filtered);
    };

    map.on("moveend", updateListings);

    updateListings();

    return () => map.off("moveend", updateListings);

  },[map,listings,setVisibleListings]);

  return null;
};

export default MapEvents;