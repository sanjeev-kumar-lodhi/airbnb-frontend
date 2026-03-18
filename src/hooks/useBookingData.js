import { differenceInDays, format } from "date-fns";
import useSearchData from "../hooks/useSearchDate";
import room from "../pages/RoomPage/Room";

const useBookingData = () => {
  const { checkIn, checkOut } = useSearchData();

  const checkInDate = checkIn ? new Date(checkIn) : null;
  const checkOutDate = checkOut ? new Date(checkOut) : null;

  const hasDates = checkInDate && checkOutDate;

 
  let nights = 0;
  if (hasDates) {
    nights = differenceInDays(checkOutDate, checkInDate);
    if (nights < 0) nights = 0;
  }

 
  const totalPrice = nights * room.pricePerNight;

  
  const formattedCheckIn = checkInDate
    ? format(checkInDate, "dd MMM")
    : "Add date";

  const formattedCheckOut = checkOutDate
    ? format(checkOutDate, "dd MMM")
    : "Add date";

  return {
    checkInDate,
    checkOutDate,
    formattedCheckIn,
    formattedCheckOut,
    nights,
    totalPrice,
    hasDates,
  };
};

export default useBookingData;