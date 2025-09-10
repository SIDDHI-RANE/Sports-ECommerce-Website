
// src/pages/CartPage.jsx
import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "../components/BreadCrumbs";

const CartPage = () => {
  const { state, removeFromCart, clearCart } = useCart();
  const cartItems = state.cartItems;
  const navigate = useNavigate();

  const [mobile, setMobile] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    city: "",
    pincode: "",
    street: "",
    state: "",
  });

  // Calculate totals
  const total = cartItems.reduce(
    (sum, item) => sum + item.product.standard_price * item.quantity,
    0
  );

  // Handle checkout
  const handleSubmit = (e) => {
    e.preventDefault();
    const orderData = {
      ...formData,
      mobile,
      cartItems,
      total,
    };

    console.log("Order submitted:", orderData);

    // Send to backend here...
    clearCart();
    navigate("/");
  };

  if (cartItems.length === 0) {
    return <p className="text-center mt-10">Your cart is empty 🛒</p>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <Breadcrumbs />
      <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>

      <p className="text-gray-500">{cartItems.length} item(s) in your cart</p>

      {/* Mobile Number Input */}
      {!showForm && (
        <div className="my-4">
          <input
            type="tel"
            placeholder="Enter Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="border p-2 rounded w-full max-w-sm"
            required
          />
          <button
            onClick={() => setShowForm(true)}
            className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded disabled:opacity-50"
            disabled={!mobile}
          >
            Continue to Address
          </button>
        </div>
      )}

      {/* Cart Items & Summary */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="md:col-span-2 space-y-4">
          {cartItems.map(({ product, quantity }) => (
            <div key={product.id} className="border rounded p-4 flex gap-4">
              <img
                src={
                  product.image_url
                    ? `http://localhost:4002/images/${product.image_url}`
                    : product.image_blob
                }
                alt={product.service_name}
                className="w-28 h-28 object-contain rounded"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{product.service_name}</h3>
                <p className="text-sm">{product.brandName}</p>
                <p className="text-sm">Qty: {quantity}</p>
                <p className="font-bold text-amber-600">
                  ₹{(product.standard_price * quantity).toFixed(2)}{" "}
                  <span className="text-xs">(₹{product.standard_price} each)</span>
                </p>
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
          <h3 className="font-semibold mb-2 text-2xl">Order Summary</h3>
          <p>Total Items: {cartItems.length}</p>
          <p className="font-bold text-lg">Total: ₹{total.toFixed(2)}</p>
          <button
            onClick={() => navigate("/CheckoutPage")}
            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
          >
            Checkout
          </button>

          {/* Address Form */}
          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="bg-orange-300 p-6 rounded shadow mt-6 space-y-4 max-w-2xl"
            >
              <h3 className="text-xl font-bold">Delivery Information</h3>

              <input
                className="w-full font-bold p-2 border rounded"
                placeholder="Full Name"
                required x
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }

              />
              <input
                className="w-full p-2 border rounded"
                placeholder="Contact Number"
                required
                value={formData.contact}
                onChange={(e) =>
                  setFormData({ ...formData, contact: e.target.value })
                }
              />
                   {/* <input
                    type="tel"
                    className="w-full p-2 border rounded"
                    placeholder="Alternate Mobile Number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                  /> */}
              <input
                className="w-full p-2 border rounded"
                placeholder="Street"
                required
                value={formData.street}
                onChange={(e) =>
                  setFormData({ ...formData, street: e.target.value })
                }
              />
              <input
                className="w-full p-2 border rounded"
                placeholder="City"
                required
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
              />
              <input
                className="w-full p-2 border rounded"
                placeholder="State"
                required
                value={formData.state}
                onChange={(e) =>
                  setFormData({ ...formData, state: e.target.value })
                }
              />
              <input
                className="w-full p-2 border rounded"
                placeholder="Pincode"
                required
                value={formData.pincode}
                onChange={(e) =>
                  setFormData({ ...formData, pincode: e.target.value })
                }
              />

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 rounded hover:bg-sky-700"
              >
                🛍️ Confirm & Place Order
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartPage;



























