// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';


const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-10 mt-12 border-t">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <div>
          <h3 className="font-bold mb-2">Company</h3>
          <ul className="space-y-1 text-sm">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2">Support</h3>
          <ul className="space-y-1 text-sm">
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/faq" className="hover:text-indigo-400">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2">Legal</h3>
          <ul className="space-y-1 text-sm">
            <li><Link to="/terms" className="hover:text-indigo-400">Terms of Service</Link></li>
            <li><Link to="/privacy" className="hover:text-indigo-400">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2">Get in Touch</h3>
          <Link to="/Equipment" className="hover:text-blue-600">Enquiry/Sale <br />Mumbai, Maharashtra</Link>
          {/* <p className="text-sm">Equipment<br />Mumbai, Maharashtra</p> */}
          <p className="text-sm mt-2 text-gray-500">© Justdial, © OpenStreetMap contributors</p>
          <p className="text-sm mt-2 text-gray-500">© {new Date().getFullYear()} My Website. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
