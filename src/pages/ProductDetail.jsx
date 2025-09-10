import React from "react";
 import { useNavigate } from "react-router-dom";
 import { useParams } from "react-router-dom";
import useApi from "../Hooks/use-api";
// import { useCart } from '../context/CartContext';
import Breadcrumbs from "../components/BreadCrumbs";

const ProductDetail = () => {
  const { id } = useParams();
    const navigate = useNavigate(); 
  // const { addToCart } = useCart(); 
  const { data = {}, loading } = useApi(`/item/${id}`);
  const product = data || {};
  console.log(product,"iiiiiiiiiiiiiiiiiddddddddddddddddddd");
  
  if (loading) return <p>Loading...</p>;

    const handleAddToCart = () => {
    
    //  addToCart(product); //Add product to cart context
    navigate("/cart"); //  Navigate after adding
    
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
       <Breadcrumbs />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Image */}
         <img 
     src={
          product.image_url
            ? `http://localhost:4002/images/${product.image_url}`
            : product.image_url
        }
          alt={product.service_name}
        className="w-full h-40 object-contain"
     />

        {/* Details */}
        <div>
          <h1 className="text-xl font-bold text-amber-700">{product.service_name}</h1>
          <p className="mt-2 text-amber-600">{product.category_description}</p>
          <p className="mt-1 text-amber-500">{product.brand_description}</p>
          <p className="mt-4 text-amber-700 text-2xl font-bold">₹{product.standard_price}</p>
          {/* <p className="mt-4 text-amber-700 text-2xl font-bold">₹ 5,999</p> */}
          {/* <p className="text-sm text-amber-500">Quantity: {product.quantity}</p> */}
          <div className="mt-4">
            {/* <p className="text-amber-700">⭐ {product.rating || "4.5"} / 5</p>
            <p className="mt-2 text-amber-600">Available Sizes: M, L, XL</p>
            <p className="mt-2 text-amber-600">Features: Lightweight, Durable, Waterproof</p> */}

        <button 
        onClick={handleAddToCart}
        
        className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
              Add to Cart
        </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
