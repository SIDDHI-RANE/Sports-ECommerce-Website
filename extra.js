//  const { data = {}, loading } = useApi(`/item/${id}`); 

// import { useNavigate } from "react-router-dom";
// import { useParams } from "react-router-dom";
// import { useCart } from '../context/CartContext';
// import useApi from "../Hooks/use-api";
// const { id } = useParams();
//  const navigate = useNavigate(); 
//  const { addToCart } = useCart(); 
//  const product = data || {};
//  const { data = {},loading } = useApi("/item/testing?keywords=&role=0&skip=1&limit=10");

//   const product = data?.dataList || [];


//  if (loading) return <p>Loading...</p>;
// const handleAddToCart = () => {

// addToCart(product); 
//     navigate("/cart");
//  };

//  return ( 
//    <div className="max-w-7xl mx-auto px-4 py-8">
      
//        <div className="mb-8">
//   <div className="text-3xl font-bold mb-4 text-gray-800">Equipment</div>
// <div className="w-full h-60 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white flex items-center justify-center rounded-xl shadow-lg animate-pulse">
//      <h3 className="text-2xl font-bold">🔥 Exclusive Deals & Trendy Sports Collections</h3>
//    </div>
//  </div> 

       
//   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//      {product.map((product) => (){
//  <div
//          key={product.id}
//   className="bg-white border rounded-md p-4 shadow hover:shadow-lg transition"
//   >
         
// <img
//  src={       product.image_url
// ? `http://localhost:4002/images/${product.image_url}`
//     : product.image_url
// }
//  alt={product.service_name}
//  className="w-full h-40 object-contain"
// />
// <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
//  <p className="text-blue-600 font-bold mt-2">₹{product.standard_price}</p>
//          <p className="text-sm text-gray-500">Quantity: {product.quantity}</p>

//     <button  
//    onClick={handleAddToCart}
        
//      className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
//        Add to Cart
//      </button> 

//            </div> 
//      ))} 
    
// </div> 

        























