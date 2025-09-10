// src/pages/PrivacyPolicy.jsx
import React from "react";
import { motion } from "framer-motion";
import Breadcrumbs from "../components/BreadCrumbs";

const PrivacyPolicy = () => {
  return (
    <motion.div
      className="max-w-4xl mx-auto p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Breadcrumbs />
      <h1 className="text-3xl font-bold mb-4 text-indigo-700">Privacy Policy</h1>
      <p className="mb-4 text-gray-300">
        Your privacy is important to us. This policy explains how we collect, use, and protect your personal data.
      </p>
      <h2 className="text-xl font-semibold mt-4">Information We Collect</h2>
      <p className="text-gray-300">
        We collect information you provide directly to us, such as when you register, fill out a form, or contact us.
      </p>
    </motion.div>
  );
};

export default PrivacyPolicy;
