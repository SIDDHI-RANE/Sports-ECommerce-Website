import React from 'react';
import Breadcrumbs from '../components/BreadCrumbs';

const ContactUs = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <Breadcrumbs />
      <h2 className="text-3xl font-bold mb-4 text-center">Contact Us</h2>
      <p className="text-gray-300 mb-6 text-center">
        We'd love to hear from you! Fill out the form below or reach us directly.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap- text-white">
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>

        <div className="bg-gray-500 p-6 rounded">
          <h3 className="text-xl font-semibold mb-2">Contact Info</h3>
          <p><strong>Address:</strong> 123 Main Street, Mumbai, India</p>
          <p><strong>Phone:</strong> +91 9876543210</p>
          <p><strong>Email:</strong> info@example.com</p>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
