import React, { useState } from 'react';

const SaleForm = () => {
  const [formData, setFormData] = useState({
    customerName: '',
    itemName: '',
    quantity: '',
    pricePerUnit: '',
    date: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const totalAmount = parseFloat(formData.quantity || 0) * parseFloat(formData.pricePerUnit || 0);
    const saleData = { ...formData, totalAmount };
    console.log('Sale Data:', saleData);
    alert('Purchase recorded successfully!');
  };

  const totalAmount = parseFloat(formData.quantity || 0) * parseFloat(formData.pricePerUnit || 0);

  return (
    <div className="max-w-xl mx-auto p-6 mt-10 bg-gray rounded-xl shadow-lg">
      
      <h2 className="text-2xl font-bold text-center mb-6">Sale Entry Form</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Customer Name</label>
          <input
            type="text"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Item Name</label>
          <input
            type="text"
            name="itemName"
            value={formData.itemName}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Quantity</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
              min="0"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Price per Unit</label>
            <input
              type="number"
              name="pricePerUnit"
              value={formData.pricePerUnit}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
              min="0"
              required
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Total Amount</label>
          <input
            type="number"
            value={totalAmount.toFixed(2)}
            className="w-full p-2 border rounded-md text-white"
            readOnly
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
            required
          />
        </div>
        <button
          type="submit"
          className="mt-4 bg-green-600 text-white py-2 rounded-md hover:bg-sky-950"
        >
          Record Sale
        </button>
      </form>
    </div>
  );
};

export default SaleForm;
