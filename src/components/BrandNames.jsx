import { Link } from "react-router-dom";

const BrandNames = ({ BrandNames }) => {
  return (
    <Link to={`/products?category=${BrandNames.service_name}`} className="block border rounded shadow hover:shadow-lg transition">
   
     <img
                src={
                       BrandNames.image_url
                       ? `http://localhost:4002/images/${BrandNames.image_url}`
                        : BrandNames.image_url
                     }

              />
      
      <div className="p-2 text-center font-semibold">{BrandNames.brand_description}</div>
      <p className="text-sm text-amber-700">{BrandNames.brand_code}</p>
      <div className="p-2 text-center font-semibold">{BrandNames.buy_price}</div>
      <div className="p-2 text-center font-semibold">{BrandNames.quantity}</div>
    </Link>
  );
};

export default BrandNames;