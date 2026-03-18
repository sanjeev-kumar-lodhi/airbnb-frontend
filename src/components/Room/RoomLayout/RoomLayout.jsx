import styles from "./RoomLayout.module.css";
import RoomInfoBottom from "../RoomInfoBottom/RoomInfoBottom";
import RoomInfoTop from "../RoomTopInfo/RoomInfoTop";
import { useEffect, useState } from "react";
import BookingCard from "./BookingCard";
import StickyHeader from "../Header/StickyHeader";
import { useSearchParams } from "react-router-dom";

const RoomLayout = ({ room }) => {
  const [showHeader, setShowHeader] = useState(false);
  const [showMiniBooking, setShowMiniBooking] = useState(false);
const [params] = useSearchParams();
const location = params.get("location");
const checkIn = params.get("checkIn");
const checkOut = params.get("checkOut");
const guests = params.get("guests");
const infants = params.get("infants");
const pets = params.get("pet");


  // show header after images
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setShowHeader(true);
      } else {
        setShowHeader(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const booking = document.getElementById("booking-card");
    if (!booking) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // 👆 booking visible → hide mini
          setShowMiniBooking(false);
        } else {
          // 👇 booking gone → show mini
          setShowMiniBooking(true);
        }
      },
      {
        threshold: 0.1,
      },
    );

    observer.observe(booking);

    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.wrapper}>
      {showHeader && (
        <StickyHeader
          showMiniBooking={showMiniBooking}
          rating={room.rating}
          reviews={room.reviews}
        />
      )}
      {/* TOP SECTION */}
      <div className={styles.topSection}>
        <RoomInfoTop room={room} />

        <div className={styles.right}>
          <BookingCard room={room}/>
        </div>
      </div>

      {/* FULL WIDTH SECTION */}
      <div className={styles.fullWidth}>
        <RoomInfoBottom room={room} />
      </div>
    </div>
  );
};

export default RoomLayout;
