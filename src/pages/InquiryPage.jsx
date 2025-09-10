import React from 'react';
import InquiryForm from '../components/InquiryForm'; // adjust path if needed
import Breadcrumbs from '../components/BreadCrumbs';

const InquiryPage = () => {
  return (
    <div className="min-h-screen bg-gray-100 pt-8">
      <Breadcrumbs />
      <InquiryForm />
    </div>
  );
};

export default InquiryPage;
