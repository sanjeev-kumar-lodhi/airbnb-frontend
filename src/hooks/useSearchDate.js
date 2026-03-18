import { useSearchParams } from "react-router-dom";

const useSearchData = () => {
  const [params, setParams] = useSearchParams();


  const data = {
    location: params.get("location") || "Nearby",
    checkIn: params.get("checkIn"),
    checkOut: params.get("checkOut"),
    guests: Number(params.get("guests")) || 1,
    infants: Number(params.get("infants")) || 0,
    children: Number(params.get("children")) || 0,
    pets: Number(params.get("pets")) || 0,
  };

  
  const updateSearch = (updates) => {
    const newParams = new URLSearchParams(params);

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === "" || value === undefined) {
        newParams.delete(key);
      } else {
        newParams.set(key, value);
      }
    });

    setParams(newParams);
  };

  return { ...data, updateSearch };
};

export default useSearchData;