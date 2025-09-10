
// Final code
import React from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiSearch } from 'react-icons/fi';
// import logo from '../assets/logo.png';
 import  { useState} from "react";
import { useCart } from '../context/CartContext';


const Navbar = () => {
    const [query, setQuery] = useState("");
  const { state } = useCart();


  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault(); // Prevent page reload
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query)}`);
    }
  };
  

  

  return (
    <header className="sticky top-0 left-0 w-full bg-white z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        

        {/* Logo */}
        {/* <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
          <img src={logo} alt="Logo" className="h-20 w-20 object-contain" />
        </div> */}
        <div className='flex items-center space-x-2 cursor-pointer'>
          <Link to="/">
          <h1 className='text-3xl bold  text-amber-800'>SPORTHALON</h1>
          </Link>
        </div>

        {/* Menu */}
        <nav className="flex items-center  space-x-4 text-base font-medium text-amber-600">
          <Link to="/" className="hover:text-blue-600">Home</Link>

          <span className="text-amber-600">|</span>
           <Link to="/products" className="hover:text-blue-600">Products</Link>
          
          <span className="text-amber-600">|</span>
          <Link to="/Equipment" className="hover:text-blue-600">Enquiry/Sale</Link>
        </nav>

        {/* Search + Cart */}
        <div className="flex items-center space-x-4">
           <form onSubmit={handleSearch} className="relative text-amber-700">
          {/* <div className="relative text-amber-700"> */}
            <input
              type="text"
              placeholder="Search..."
             
                value={query}
              //  onChange={handleSearch}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-3 pr-8 py-1 border border-gray-700 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

              {/* <button type="submit">
              <FiSearch className="absolute right-2 top-1.5 w-4 h-4 text-gray-800" />
            </button> */}
            

            </form>
         
        
          <Link to="/cart" className="text-amber-600 hover:underline hover:text-blue-600">
          <div className='h-5 w-5 bg-amber-600 rounded-full text-white text-xs ml-4 flex justify-center items-center' > <p>{state.cartItems.length}</p></div>
            <FiShoppingCart className="w-5 h-5 mr-1" />
            
            {/* {totalItems > 0 && (
              <span className="bg-red-600 text-white rounded-full px-2 text-xs ml-1">
                {totalItems}
              </span>
            )} */}

         
       

          </Link>
          <Link to="/inquiry" className="hover:underline">Inquiry</Link>


        
        </div>
      </div>
    </header>
  );
};

export default Navbar;





