
import React from 'react';
import InquiryForm from '../components/InquiryForm';
import SaleForm from '../components/SaleForm';
import Breadcrumbs from '../components/BreadCrumbs';

const EquipmentPage = () => {

  return(
<div className="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs />

       {/* Hero Banner */}
       <div className="mb-8">
         {/* <div className="text-3xl font-bold mb-4 text-amber-600">Equipment</div> */}
         <div className="w-full h-60 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white flex items-center justify-center rounded-xl shadow-lg animate-pulse">
           <h3 className="text-2xl font-bold">🔥 Exclusive Deals & Trendy Sports Collections</h3>
         </div>

      <div className="mt-10"><SaleForm /></div>

        <div className="mt-10"><InquiryForm /></div>
</div>
</div>
      
   );
};


export default EquipmentPage;

  
