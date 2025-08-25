// src/pages/NotFound.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex items-center justify-center h-[80vh] text-center">
      <div>
        <h1 className="text-5xl font-bold text-blue-700 mb-4">404</h1>
        <p className="text-lg text-gray-600 mb-6">Oops! Page not found.</p>
        <Link
          to="/"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
