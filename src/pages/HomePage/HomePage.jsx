import { rowsData } from '../../components/PropertyListing/PropertyData';
import PropertyRow from '../../components/PropertyListing/PropertyRow';
const HomePage = () => {
  return (
    <div className='cardsContainer'>
      {rowsData.map((row, index) => (
        <PropertyRow
          key={index}
          title={row.title}
          properties={row.properties}
          size={row.size}
        />
      ))}
    </div>
  );
};

export default HomePage;
