import { MapContainer, TileLayer, Marker ,Popup} from "react-leaflet";
import L from "leaflet";
import styles from "./MapView.module.css";
import MapEvents from "./MapEvents";

const listings = [
  { id: 1, price: 72861, lat: 23.25, lng: 77.41 },
  { id: 2, price: 51793, lat: 23.26, lng: 77.42 },
  { id: 3, price: 82165, lat: 23.27, lng: 77.43 },
];

const createPriceIcon = (price, isActive) => {
  return L.divIcon({
    className: "",
    html: `
      <div class="${isActive ? "active-marker" : "price-marker"}">
        ₹${price}
      </div>
    `,
    iconSize: [60, 30],
    iconAnchor: [30, 15],
  });
};

const MapView = ({
  listings=[],
  activeListing,
  setVisibleListings,
  selectedListing,
  setSelectedListing
}) => {
  return (
    <MapContainer
      center={[23.25, 77.41]}
      zoom={12}
      className={styles.mapContainer}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <MapEvents listings={listings} setVisibleListings={setVisibleListings} />

      {listings.map((item) => (
        <Marker
          key={listings.id}
          position={[item.lat, item.lng]}
          icon={createPriceIcon(item.price, activeListing === item.id)}
          eventHandlers={{
            click: () => setSelectedListing(item),
          }}
        />
      ))}
      {selectedListing && (
        <Popup
          position={[selectedListing.lat, selectedListing.lng]}
          offset={[0, -20]}
        >
          <div className={styles.mapCard}>
            <img src={selectedListing.images[0]} className={styles.mapImage} />

            <div className={styles.mapInfo}>
              <h4>{selectedListing.title}</h4>
              <p>★ {selectedListing.rating}</p>
              <p>₹{selectedListing.newPrice}</p>
            </div>
          </div>
        </Popup>
      )}
    </MapContainer>
  );
};

export default MapView;
