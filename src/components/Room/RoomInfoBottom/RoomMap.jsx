import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import styles from "./MapSection.module.css";

const homeIcon = L.divIcon({
  className: "",
  html: `
    <div class="home-marker">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="white">
        <path d="M12 3l9 8h-3v8h-5v-5H11v5H6v-8H3z"/>
      </svg>
    </div>
  `,
  iconSize: [40,40],
  iconAnchor: [20,40]
});

const RoomMap = ({ lat, lng }) => {
  return (
    <MapContainer
      center={[lat, lng]}
      zoom={14}
      scrollWheelZoom={true}
      className={styles.map}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker
        position={[lat, lng]}
        icon={homeIcon}
      />
    </MapContainer>
  );
};

export default RoomMap;