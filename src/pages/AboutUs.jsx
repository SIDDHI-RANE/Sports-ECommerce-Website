import React from 'react';
import Breadcrumbs from '../components/BreadCrumbs';

const AboutUs = () => {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <Breadcrumbs />
      <h2 className="text-3xl font-bold mb-4 text-center">About Us</h2>
      <p className="text-gray-300 mb-6 text-center">
        Welcome to our platform. We are passionate about delivering quality products and a seamless shopping experience.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
          <p className="text-gray-300">
            To provide a wide range of products with the best customer experience and support. We believe in transparency, trust, and quality.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2">Why Choose Us</h3>
          <ul className="list-disc pl-5 text-gray-300">
            <li>Fast & Secure Shopping</li>
            <li>Trusted Brands</li>
            <li>Competitive Prices</li>
            <li>Responsive Support</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
