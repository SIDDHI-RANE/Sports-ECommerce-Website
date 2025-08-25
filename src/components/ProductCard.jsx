import React from 'react';
// import CategoryCard from './CategoryCard';
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
// import  useApi  from '../Hooks/use-api';
const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate(); 

  const handleAddToCart = () => {
    
      addToCart(product); // 
      navigate("/cart");
};
 const handleNavigateToDetail = () => {
    navigate(`/product/${product.id}`);
  };


  return (
    <div className="border rounded shadow hover:shadow-lg p-3">

        {/* Clickable Product Info */}
      <div onClick={handleNavigateToDetail}>

      <h3 className="font-semibold mt-2">{product.service_name}</h3>
     <img 
     src={
          product.image_url
            ? `http://localhost:4002/images/${product.image_url}`
            : product.image_url
        }
          alt={product.service_name}
        className="w-full h-40 object-contain"
     />
      <p className="text-sm text-gray-500">{product.categoryName}</p>
      <p className="text-sm text-blue-600">{product.brand_description}</p>
      {/* <p className="text-blue-600 font-bold">₹{product.buy_price}</p> */}
      <p className="text-blue-600 font-bold">₹{product.standard_price}</p>

      
      <p className="text-xs">Quantity: {product.quantity}</p>  


            {/*  Add to Cart Button */}
      <button
        onClick=
        // {
          {handleAddToCart}
          
        //   () =>
        //   addToCart({
        //     id: product.id,
        //     name: product.service_name,
        //     price: product.buy_price,
        //     image: product.image_url
        //       ? `http://localhost:4002/images/${product.image_url}`
        //       : product.image_url,
        //   })
        // }


        // OR
        //  onClick={() => addToCart(product)}
        className="mt-3 w-full bg-amber-600 hover:bg-sky-950 text-white px-4 py-2 rounded"
      >
        Add to Cart
      </button>






</div>


    </div>
  );
};

export default ProductCard;



{/* <img src={imageSrc} alt={product.service_name} className="w-full h-40 object-contain" /> */}
