import "./Property.css";
import PropertyAttribute from "./PropertyAttribute/PropertyAttribute";

const Property = ({
  address,
  rent,
  date,
}) => {
  return (
    <div 
      className="property-card"
    >
      <PropertyAttribute text={address} />
      <PropertyAttribute 
        text={`£${rent} / month`}
        color="#2CDEB6"
        bold
      />
      <PropertyAttribute text={`Available from: ${date}`} />
    </div>
  );
};

export default Property;
