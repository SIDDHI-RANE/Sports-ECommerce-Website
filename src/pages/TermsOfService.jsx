// src/pages/TermsOfService.jsx
import React from "react";
import { motion } from "framer-motion";
import Breadcrumbs from "../components/BreadCrumbs";

const TermsOfService = () => {
  return (
    <motion.div
      className="max-w-4xl mx-auto p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Breadcrumbs />
      <h1 className="text-3xl font-bold mb-4 text-indigo-700">Terms of Service</h1>
      <p className="mb-4 text-gray-300">
        Welcome to our website! These Terms of Service outline the rules and regulations for using our site.
      </p>
      <ul className="list-disc pl-6 text-gray-300 space-y-2">
        <li>You must be at least 18 years old to use our services.</li>
        <li>Do not use our site for illegal activities.</li>
        <li>We reserve the right to terminate accounts for any misuse.</li>
      </ul>
    </motion.div>
  );
};

export default TermsOfService;
