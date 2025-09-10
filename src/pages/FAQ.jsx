// src/pages/FAQ.jsx
import React from "react";
import { motion } from "framer-motion";
import Breadcrumbs from "../components/BreadCrumbs";

const FAQ = () => {
  const faqs = [
    { question: "How do I place an order?", answer: "Browse products, add to cart, and proceed to checkout." },
    { question: "What payment methods do you accept?", answer: "We accept UPI, credit/debit cards, and net banking." },
    { question: "How can I track my order?", answer: "After shipping, you’ll get a tracking link via email/SMS." },
  ];

  return (
    <motion.div
      className="max-w-4xl mx-auto p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Breadcrumbs />
      <h1 className="text-3xl font-bold mb-6 text-indigo-700">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
            <h2 className="font-semibold text-lg">{faq.question}</h2>
            <p className="text-gray-300 mt-2">{faq.answer}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default FAQ;














// Hie My Name is Siddhi G Rane. I am Node JS Developer Having 3 years  experience in Alt-Pi Fintech Pvt Ltd.
// I have completed MSc in Computer Science. I have 6 years experience in Education Field as a lecturer.
// My Skillset as below:
// Node JS, Express JS, React JS-Vite, Tailwind  CSS, Figma, Firebase, CSS3, MongoDB, MYSQL,Sequelize-ORM, git, good to have typescript,AWS-EC2,RDS,Console,Docker