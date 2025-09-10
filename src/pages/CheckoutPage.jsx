// Form 1
// import React from 'react';
// import Breadcrumbs from '../components/BreadCrumbs';

// const CheckoutPage = () => {
//   return (
//     <div className="container mx-auto px-4 py-10">
//       <Breadcrumbs />
//       <h2 className="text-2xl font-bold mb-6">💳 Checkout</h2>
//       <form className="space-y-4 max-w-lg text-amber-600 ">
//         <input type="text" placeholder="Full Name" className="w-full p-2 border rounded" />
//         <input type="text" placeholder="Contact No" className="w-full p-2 border rounded" />
//         <input type="text" placeholder="Address" className="w-full p-2 border rounded" />
//         <input type="text" placeholder="State" className="w-full p-2 border rounded" />
//         <input type="text" placeholder="Country" className="w-full p-2 border rounded" />
//         <input type="text" placeholder="PostCode" className="w-full p-2 border rounded" />

//         <button type="submit" 
//         className="w-full bg-white text-amber-600 
//         py-2 rounded hover:bg-sky-900">
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// };

// export default CheckoutPage;



// Form 2
// src/pages/CheckoutPage.jsx
import React, { useState } from "react";
import Breadcrumbs from '../components/BreadCrumbs';

const CheckoutPage = ({ onSubmit }) => {
  const [contact, setContact] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    city: "",
    pincode: "",
    street: "",
    state: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...formData, contact };
    if (onSubmit) {
      onSubmit(data);
    }
    console.log("Delivery Information:", data);
  };

  return (
     <div className="max-w-4xl mx-auto p-6">
      
      <Breadcrumbs />
    <form
      onSubmit={handleSubmit}
      className="bg-orange-300 p-6 rounded shadow space-y-4 max-w-2xl mx-auto"
    >
      <h3 className="text-xl font-bold">Delivery Information</h3>

      <input
        className="w-full p-2 border rounded"
        placeholder="Full Name"
        required
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <input
        className="w-full p-2 border rounded"
        placeholder="Contact Number"
        required
        value={formData.contact}
        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
      />
  
      <input
        className="w-full p-2 border rounded"
        placeholder="Street"
        required
        value={formData.street}
        onChange={(e) => setFormData({ ...formData, street: e.target.value })}
      />
      <input
        className="w-full p-2 border rounded"
        placeholder="City"
        required
        value={formData.city}
        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
      />
      <input
        className="w-full p-2 border rounded"
        placeholder="State"
        required
        value={formData.state}
        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
      />
      <input
        className="w-full p-2 border rounded"
        placeholder="Pincode"
        required
        value={formData.pincode}
        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
      />

      <button
        type="submit"
        className="w-full bg-green-600 text-white py-2 rounded hover:bg-sky-700"
      >
        🛍️ Confirm & Place Order
      </button>
    </form>
    </div>
  );
};

export default CheckoutPage;

