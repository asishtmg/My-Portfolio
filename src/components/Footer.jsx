import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  const handleEmailClick = () => {
    // Directly open Gmail with pre-filled recipient
    window.open('https://mail.google.com/mail/?view=cm&fs=1&to=asishempire5634@gmail.com', '_blank');
  };

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center space-y-8">
          {/* "Have a project in mind?" text */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-2xl md:text-3xl font-medium text-gray-800 dark:text-gray-200 tracking-wide">
              Have a project in mind?
            </h3>
          </motion.div>
          
          {/* Email address */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <a
              onClick={handleEmailClick}
              className="text-xl md:text-2xl text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors duration-300 cursor-pointer tracking-wide"
            >
              asishempire5634@gmail.com
            </a>
          </motion.div>
          
          {/* Copyright/credit text */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 tracking-wide">
              Design & built by Asish Tamang
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}