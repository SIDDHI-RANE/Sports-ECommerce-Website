// // src/pages/CartPage.jsx
// code 1 import React from 'react';


// const CartPage = () => {

  
//   const cartItems = [
//     {
//       id: 1,
//       name: 'Running Shoes',
//       price: 1499,
//       quantity: 2,
//       image: 'https://via.placeholder.com/80',
//     },
//     {
//       id: 2,
//       name: 'Sports T-shirt',
//       price: 799,
//       quantity: 1,
//       image: 'https://via.placeholder.com/80',
//     },
//   ];

//   const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
//   const tax = subtotal * 0.18; // 18% GST
//   const grandTotal = subtotal + tax;

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-8">
//       <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {/* Cart Items */}
//         <div className="md:col-span-2 space-y-4">
//           {cartItems.map((item) => (
//             <div key={item.id} className="flex items-center gap-4 border p-4 rounded-md shadow-sm">
//               <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
//               <div className="flex-1">
//                 <h3 className="text-lg font-medium">{item.name}</h3>
//                 <p className="text-sm text-gray-500">₹{item.price} × {item.quantity}</p>
//               </div>
//               <div className="text-right">
//                 <p className="font-semibold">₹{item.price * item.quantity}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Order Summary */}
//         <div className="border p-6 rounded-md shadow-md">
//           <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
//           <div className="flex justify-between mb-2">
//             <span>Subtotal</span>
//             <span>₹{subtotal.toFixed(2)}</span>
//           </div>
//           <div className="flex justify-between mb-2">
//             <span>Tax (18%)</span>
//             <span>₹{tax.toFixed(2)}</span>
//           </div>
//           <div className="flex justify-between font-bold text-lg border-t pt-2">
//             <span>Total</span>
//             <span>₹{grandTotal.toFixed(2)}</span>
//           </div>

//           <button className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition">
//             Checkout
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CartPage;

//  code 2 final
//  import React from 'react';
//  import { useParams } from "react-router-dom";
//  import useApi from "../Hooks/use-api";

// const CartPage = () => {
//   const { id } = useParams();
//   const { data = {}, loading } = useApi(`/item/${id}`);
//   const product = data || {};
//   if (loading) return <p>Loading...</p>;

  
//   return (
//     <div className="max-w-6xl mx-auto p-4">
//       <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>

//       {/* Cart Items Section */}
//       <div className="flex flex-col lg:flex-row gap-6 ">
//         {/* Left Side - Cart Items */}
//         <div className="lg:w-2/3 space-y-4 ">
//           {/* Cart Item Card */}
//           <div className="border rounded p-4 shadow-md">
//             <div className="flex flex-col md:flex-row items-start md:items-center gap-4    ">
//               <img
//                 // src="https://contents.mediadecathlon.com/p2190520/k$05001b4b70c924b07db9bc1fcd08d688/road-bike-triban-rc-120-disc-carbon-fork.jpg"
//                 // src="http://localhost:4002/images/nike-revolution-6.webp"
//               src=  {
//                       product.image_url
//                       ? `http://localhost:4002/images/${product.image_url}`
                       
//                        :"http://localhost:4002/images/nike-revolution-6.webp"
//                    }
//                 alt="nike-revolution-6"
//                 className="w-40 h-auto rounded bg-white"
//               />
//               <div className="flex-1 space-y-1">
//                 <h3 className="text-lg font-semibold">nike-revolution-6</h3>
//                 <p className="text-sm text-gray-200">BTWIN | Ref: 8627814</p>
//                 <p className="text-sm text-gray-200">Size: L</p>
//                 <p className="text-sm">Qty: 1</p>
//                 <div className="flex items-center gap-2 text-sm">
//                   <p className="text-red-600 font-bold">₹ 5,999</p>
//                   <p className="line-through text-gray-200">₹ 6,999</p>
//                   <span className="text-green-600">14.3% Off</span>
//                 </div>
//                 <p className="text-sm text-gray-200">Delivery by 31st Aug 2025</p>
//                 <p className="text-sm text-red-500">Only 2 quantity available</p>
//               </div>
//             </div>
//           </div>

//           {/* Item Summary */}
//           <div className="text-sm text-gray-200">
//             Items in Cart: <strong>1</strong> of <strong>1</strong> items selected
//           </div>
//         </div>

//         {/* Right Side - Delivery + Summary */}
//         <div className="lg:w-1/3 space-y-6">
//           {/* Delivery Options */}
//           <div className="border rounded p-4 shadow-md">
//             <h3 className="font-semibold mb-2">Select Delivery Option</h3>
//             <p className="text-sm mb-1">Choose home delivery or pickup from store</p>

//             {/* Pincode */}
//             <div className="flex justify-between items-center mt-2 text-sm">
//               <span className="text-gray-200">Pincode: <strong>560002</strong></span>
//               <button className="text-blue-600 font-medium">Change</button>
//             </div>

//             {/* Home Delivery */}
//             <div className="mt-3">
//               <p className="font-medium text-sm">Home Delivery</p>
//               <p className="text-xs text-gray-200">Get it by 31st Aug 2025</p>
//               <p className="text-xs text-gray-200 mt-1">
//                 <span className="block">Delivery Address:</span>
//                 Mumbai, MAHARASHTRA, 560002
//               </p>
//               <button className="text-blue-600 font-medium text-sm mt-1">Login to add delivery address</button>
//             </div>

//             {/* Pickup from Store */}
//             <div className="mt-4 border-t pt-2">
//               <p className="font-medium text-sm">Pickup from Store</p>
//               <p className="text-xs text-gray-300">Pickup after 9:00 AM, Tomorrow</p>
//               <p className="text-xs text-gray-300 mt-1">
//                 Store Address:
//                 <br />
//                 DSI BRIGADE ROAD: Eva Mall, No.60 Ashok Nagar,
//                 <br />
//                 Victoria Layout Mumbai, MAHARASHTRA 560025
//               </p>
//               <button className="text-blue-600 font-medium text-sm mt-1">Change pickup point</button>
//             </div>
//           </div>

//           {/* Order Summary */}
//           <div className="border rounded p-4 shadow-md">
//             <h3 className="font-semibold mb-2">Order Summary</h3>

//             <div className="flex justify-between text-sm">
//               <span>Total Price (Inc GST)</span>
//               <span>₹ 6,999</span>
//             </div>
//             <div className="flex justify-between text-sm text-green-600">
//               <span>Discount</span>
//               <span>-₹ 1,000</span>
//             </div>
//             <div className="flex justify-between text-sm">
//               <span>Convenience Fee</span>
//               <span className="text-green-600">Free ₹ 100</span>
//             </div>

//             <hr className="my-2" />

//             <div className="flex justify-between font-bold text-lg">
//               <span>Total</span>
//               <span>₹ 5,899</span>
//             </div>

//             <p className="text-sm text-green-600 mt-1">You save ₹ 5,899 in this order</p>

//             <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded shadow">
//               PROCEED TO CHECKOUT
//             </button>
//           </div>
//         </div>


 




//       </div>



//     </div>
//   );
// };

// export default CartPage;



// code 4 final
import React from "react";
import { useCart } from "../context/CartContext";
 import { useNavigate } from "react-router-dom";


const CartPage = () => {
  const { state, removeFromCart} = useCart();
  const navigate = useNavigate();
 

  const total = state.cartItems.reduce(
    (sum, item) => sum + item.product.standard_price * item.quantity,
    0
  );

  if (state.cartItems.length === 0) {
    return <p className="text-center mt-10">Your cart is empty 🛒</p>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="md:col-span-2 space-y-4">
          {state.cartItems.map(({ product, quantity }) => (
            <div key={product.id} className="border rounded p-4 flex gap-4">
              {/* <img
                src={product.image}
                alt={product.name}
                className="w-24 h-24 object-contain"
              /> */}
                <img 
     src={
          product.image_url
            ? `http://localhost:4002/images/${product.image_url}`
            : product.image_url
        }
          alt={product.service_name}
        className="w-full h-40 object-contain"
     />
              <div className="flex-1">
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-sm">₹{product.standard_price} × {quantity}</p>
                <p className="font-bold">₹{product.standard_price * quantity}</p>
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="text-red-600 text-sm mt-2"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="border rounded p-4 shadow-md">
          <h3 className="font-semibold mb-2">Order Summary</h3>
          <p>Total Items: {state.cartItems.length}</p>
          <p className="font-bold text-lg">Total: ₹{total}</p>
          <button
            onClick={() => { navigate("/CheckoutPage")}}
            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;





























// code 3 import React from "react";
// import { useCart } from "../context/CartContext";

// const CartPage = () => {
//   const { cart, removeFromCart } = useCart();

//   const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
//   const tax = subtotal * 0.18;
//   const grandTotal = subtotal + tax;

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-8">
//       <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {/* Cart Items */}
//         <div className="md:col-span-2 space-y-4">
//           {cart.length === 0 ? (
//             <p>Your cart is empty.</p>
//           ) : (
//             cart.map((item) => (
//               <div key={item.id} className="flex items-center gap-4 border p-4 rounded-md shadow-sm">
//                 <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
//                 <div className="flex-1">
//                   <h3 className="text-lg font-medium">{item.name}</h3>
//                   <p className="text-sm text-gray-500">₹{item.price} × {item.quantity}</p>
//                 </div>
//                 <div className="text-right">
//                   <p className="font-semibold">₹{item.price * item.quantity}</p>
//                   <button
//                     className="text-red-500 text-sm mt-1"
//                     onClick={() => removeFromCart(item.id)}
//                   >
//                     Remove
//                   </button>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>

//         {/* Order Summary */}
//         {cart.length > 0 && (
//           <div className="border p-6 rounded-md shadow-md">
//             <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
//             <div className="flex justify-between mb-2">
//               <span>Subtotal</span>
//               <span>₹{subtotal.toFixed(2)}</span>
//             </div>
//             <div className="flex justify-between mb-2">
//               <span>Tax (18%)</span>
//               <span>₹{tax.toFixed(2)}</span>
//             </div>
//             <div className="flex justify-between font-bold text-lg border-t pt-2">
//               <span>Total</span>
//               <span>₹{grandTotal.toFixed(2)}</span>
//             </div>
//             <button className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition">
//               Checkout
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CartPage;


// code 4 old was code 2
// src/pages/CartPage.jsx
// import React from "react";
// import { useCart } from "../context/CartContext";

// const CartPage = () => {
//   const { cart, removeFromCart, updateQuantity } = useCart();

//   const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
//   const tax = subtotal * 0.18;
//   const grandTotal = subtotal + tax;

//   if (cart.length === 0) {
//     return <p className="text-center py-10">🛒 Your cart is empty.</p>;
//   }

//   return (
//     <div className="max-w-6xl mx-auto p-4">
//       <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {/* Cart Items */}
//         <div className="md:col-span-2 space-y-4">
//           {cart.map((item) => (
//             <div key={item.id} className="flex items-center gap-4 border p-4 rounded shadow">
//               <img src={item.image} alt={item.name} className="w-20 h-20 object-cover" />
//               <div className="flex-1">
//                 <h3 className="font-semibold">{item.name}</h3>
//                 <p>₹{item.price}</p>
//                 <div className="flex items-center gap-2">
//                   <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
//                   <span>{item.quantity}</span>
//                   <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
//                 </div>
//               </div>
//               <div className="text-right">
//                 <p className="font-bold">₹{item.price * item.quantity}</p>
//                 <button
//                   onClick={() => removeFromCart(item.id)}
//                   className="text-red-500 text-sm"
//                 >
//                   Remove
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Summary */}
//         <div className="border p-4 rounded shadow">
//           <h3 className="font-semibold mb-4">Order Summary</h3>
//           <p className="flex justify-between">
//             <span>Subtotal</span> <span>₹{subtotal.toFixed(2)}</span>
//           </p>
//           <p className="flex justify-between">
//             <span>Tax (18%)</span> <span>₹{tax.toFixed(2)}</span>
//           </p>
//           <p className="flex justify-between font-bold text-lg border-t pt-2">
//             <span>Total</span> <span>₹{grandTotal.toFixed(2)}</span>
//           </p>
//           <button className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded">
//             Checkout
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CartPage;
