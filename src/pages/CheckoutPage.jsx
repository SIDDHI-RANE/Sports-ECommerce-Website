import React from 'react';

const CheckoutPage = () => {
  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6">💳 Checkout</h2>
      <form className="space-y-4 max-w-lg text-amber-600 ">
        <input type="text" placeholder="Full Name" className="w-full p-2 border rounded" />
        <input type="text" placeholder="Contact No" className="w-full p-2 border rounded" />
        <input type="text" placeholder="Address" className="w-full p-2 border rounded" />
        <input type="text" placeholder="State" className="w-full p-2 border rounded" />
        <input type="text" placeholder="Country" className="w-full p-2 border rounded" />
        <input type="text" placeholder="PostCode" className="w-full p-2 border rounded" />

        <button type="submit" 
        className="w-full bg-white text-amber-600 
        py-2 rounded hover:bg-sky-900">
          Submit
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;
