import RatingSection from "./RatingSection";
import MapSection from "./MapSection";
import HostSection from "./HostSection";
import PoliciesSection from "./PoliciesSection";
import styles from "./RoomInfoBottom.module.css";

const RoomInfoBottom = ({room}) => {

  return (

    <div className={styles.container}>
      <RatingSection room={room}/>
      <MapSection room={room}/>
      <HostSection room={room}/>
      <PoliciesSection room={room}/>
        
    </div>

  );

};

export default RoomInfoBottom;