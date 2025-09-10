import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const FloatingCart = () => {
  const { state, removeFromCart, clearCart ,addToCart} = useCart();
  const navigate = useNavigate();

  const totalItems = state.cartItems.reduce(
    (sum, item) => sum + (item.quantity || 0),
    0
  );
  const totalAmount = state.cartItems.reduce(
     (sum, item) => sum + (Number(item.product.standard_price) || 0) * (item.quantity || 0),
    0
  );

  return (
    <div className="fixed top-20 right-5 w-80 bg-amber-300 shadow-xl rounded-xl p-4 z-50">
      <h2 className="text-lg font-semibold border-b pb-2 mb-3 flex justify-between items-center"><span>🛒 Your Cart</span>
       <div className="flex gap-2">
          <button
      onClick={() => state.cartItems.forEach(item => addToCart(item.product))}
      className="bg-green-500 text-white w-7 h-7 rounded-full flex items-center justify-center"
    >
      +
    </button>
    <button
      onClick={() => state.cartItems.forEach(item => removeFromCart(item.product.id))}
      className="bg-red-500 text-white w-7 h-7 rounded-full flex items-center justify-center"
    >
      −
    </button>
       </div>
      </h2>

      {state.cartItems.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        <>
          <ul className="space-y-3">
            {state.cartItems.map((item) => (
              <li
                key={item.product.id}
                className="flex justify-between items-center border-b pb-2"
              >
                <div>
                  <p className="font-medium">{item.product.name}</p>
                  <p className="text-sm text-gray-600">
                    Qty: {item.quantity} × ₹{item.product.standard_price}
                  </p>
                </div>
                <div className="flex items-center gap-2">

                  <button
                    onClick={() => addToCart(item.product)}
                    className="text-red-500 text-sm font-bold"
                    // className="text-red-500 text-sm hover:underline"
                  >
                    +
                  </button>

                  <p className="font-semibold">
                    ₹{item.product.standard_price * item.quantity}
                  </p>


                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-red-500 text-sm"
                    // className="text-red-500 text-sm hover:underline"
                  >
                    −
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t pt-3">
            <p className="flex justify-between">
              <span>Total Items:</span>
              <span>{totalItems}</span>
            </p>
            <p className="flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span>₹{totalAmount}</span>
            </p>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              // onClick={() => { navigate("/CheckoutPage")}}
               onClick={() => navigate("/cart")}  // go to full CartPage
            >
              Checkout
            </button>
            <button
              className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition"
              onClick={clearCart}
            >
              Clear
            </button>
          </div>
        </>
      )}
    </div>
  );  
};

export default FloatingCart;
