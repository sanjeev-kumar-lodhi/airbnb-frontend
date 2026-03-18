import PropertyCard from "./PropertyCard";
import { BsArrowRightShort } from "react-icons/bs";
import { useRef } from "react";
import { MdKeyboardArrowRight, MdKeyboardArrowLeft } from "react-icons/md";

const PropertyRow = ({ title, properties, size }) => {
  const scrollRef = useRef(null);

  const goToEnd = () => {
    scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
  };

  const goToStart = () => {
    scrollRef.current.scrollLeft = 0;
  };
  return (
    <div>
      <div className="row" ref={scrollRef}>
        <div className="rowHeader">
          <h2 className="display">
            {title}{" "}
            <span className="circle" >
              <BsArrowRightShort />
            </span>
          </h2>

          <div className="display">
            <div className="circle">
              <MdKeyboardArrowLeft onClick={goToStart} />
            </div>
            <div className="circle">
              <MdKeyboardArrowRight onClick={goToEnd} />
            </div>
          </div>
        </div>

        <div
          className={`rowCards ${size === "large" ? "recentRow" : "normalRow"}`}
          ref={scrollRef}
        >
          {properties.map((item) => (
          <PropertyCard key={item.id} {...item} size={size} />
        ))}
        </div>
      </div>
    </div>
  );
};

export default PropertyRow;
