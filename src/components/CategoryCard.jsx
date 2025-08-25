import { Link } from "react-router-dom";

const CategoryCard = ({ category }) => {
  return (
    <Link to={`/products?category=${category.service_name}`} className="block border rounded shadow hover:shadow-lg transition">
   
     <img
                src={
                       category.image_url
                       ? `http://localhost:4002/images/${category.image_url}`
                        : category.image_url
                     }

              />
      
      <div className="p-2 text-center font-semibold">{category.categoryName}</div>
      {/* <p className="text-sm text-amber-700">{category.brand_description}</p> */}
      <p className="text-sm text-amber-700">{category.category_description}</p>
     
      
      {/* <div className="p-2 text-center font-semibold">{category.standard_price}</div> */}
      {/* <div className="p-2 text-center font-semibold">{category.quantity}</div> */}
      
    </Link>
  );
};

export default CategoryCard;