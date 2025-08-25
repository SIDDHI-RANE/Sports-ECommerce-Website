import React, { useState } from 'react';

const InquiryForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contactNumber: '',
    customer: '',
    address: '',
    place: '',
    street: '',
    pinCode: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    // You can add API submission logic here
    alert("Form submitted successfully!");
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray shadow-md rounded-xl mt-10 text-white">
      <h2 className="text-2xl font-bold mb-6 text-center">Item Search Inquiry Form</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
        {[
          { label: 'First Name', name: 'firstName' },
          { label: 'Last Name', name: 'lastName' },
          { label: 'Email', name: 'email', type: 'email' },
          { label: 'Contact Number', name: 'contactNumber' },
          { label: 'Customer', name: 'customer' },
          { label: 'Address', name: 'address' },
          { label: 'Place', name: 'place' },
          { label: 'Street', name: 'street' },
          { label: 'Pin Code', name: 'pinCode' },
        ].map(({ label, name, type = 'text' }) => (
          <div key={name}>
            <label className="block mb-1 text-sm font-medium text-white">{label}</label>
            <input
              type={type}
              name={name}
              value={formData[name]}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
              required
            />
          </div>
        ))}
        <div className="md:col-span-2 text-center mt-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-sky-900 transition"
          >
            Submit Inquiry
          </button>
        </div>
      </form>
    </div>
  );
};

export default InquiryForm;
