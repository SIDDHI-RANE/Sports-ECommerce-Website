import React from 'react';

import { StrictMode } from 'react'
import { createRoot,ReactDOM  } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
// import CartProvider from './context/CartProvider';
import { CartProvider } from "./context/CartContext.jsx";

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
);