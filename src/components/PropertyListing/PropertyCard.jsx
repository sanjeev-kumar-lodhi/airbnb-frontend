import { FaHeart } from "react-icons/fa";
import { AiFillStar } from "react-icons/ai";


const PropertyCard = ({ image, location, rating, price, size }) => {

  return (
    <div className={`card  `}>

      <div className="cardImage">
        <img src={image} alt="" />

        {rating >= 4.8 && (
          <span className="badge">Guest favourite</span>
        )}

        <FaHeart className="heart"/>
      </div>

      <div className="cardInfo">
        <h4>{location}</h4>
        <p>1 bed · < AiFillStar /> {rating}</p>
        <p className="price">{price} for 24 nights</p>
      </div>

    </div>
  );
};

export default PropertyCard;