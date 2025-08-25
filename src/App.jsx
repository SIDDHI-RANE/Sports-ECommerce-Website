import { Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Equipment from "./pages/Equipment";
import Cart from "../src/pages/CartPage";
import ProductCard from "./components/ProductCard";
import BrandNames from "./components/BrandNames";
// import NotFound from "./pages/NotFound";
import InquiryPage from './pages/InquiryPage';
import Saleform from '../../decathlon-clone/src/pages/SalePage';
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import FAQ from "./pages/FAQ";
import CheckoutPage from "./pages/CheckoutPage";

function App() {

  return (

    <div>
      <Navbar />
      {/* <Navbar onSearch={setSearchQuery} /> */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Equipment" element={<Equipment />} />
          <Route path="/products" element={<ProductList />} />


          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />

          <Route path="/brandnames" element={<BrandNames />} />
          {/* <Route path="*" element={<div>404 Not Found</div>} />
            <Route path="*" element={<NotFound />} />  */}
          <Route path="/inquiry" element={<InquiryPage />} />
          <Route path="/sale" element={<Saleform />} />


          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          < Route path="/terms" element={<TermsOfService />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/CheckoutPage" element={<CheckoutPage/>} />

        </Routes>
      </main>
      <Footer />
    </div>

  );
}

export default App;


// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
