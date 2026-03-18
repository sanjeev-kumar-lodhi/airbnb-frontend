import { useSearchParams } from "react-router-dom";
import RoomHeader from "./RoomHeader";
import GuestFavoriteCard from "./GuestFavoriteCard";
import HostPreview from "./HostPreview";
import ListingHighlights from "./ListingHighlights";
import DescriptionSection from "./DescriptionSection";
import CalendarSection from "./CalendarSection";
import Amenities from "./Amenities";
import styles from "./RoomInfoTop.module.css";

const RoomInfoTop = ({ room }) => {
  const [params] = useSearchParams();

  const checkIn = params.get("checkIn") || room.defaultCheckIn;

  const checkOut = params.get("checkOut") || room.defaultCheckOut;

  const location = params.get("location") || room.location;

  return (
    <div className={styles.container}>
      <RoomHeader room={room} />
      <GuestFavoriteCard room={room} />
      <HostPreview room={room} />
      <ListingHighlights room={room} />
      <DescriptionSection room={room} />
      <Amenities room={room} />
      <CalendarSection
        location={location}
        checkIn={checkIn}
        checkOut={checkOut}
      />
    </div>
  );
};

export default RoomInfoTop;
