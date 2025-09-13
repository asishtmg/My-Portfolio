import React from 'react';
import { motion } from 'framer-motion';

export default function Card({ 
  children, 
  className = '', 
  hover = true,
  gradient = false,
  ...props 
}) {
  const baseClasses = gradient 
    ? 'bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700'
    : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700';
  
  const classes = `${baseClasses} rounded-xl shadow-sm transition-all duration-300 ${className}`;

  return (
    <motion.div
      className={classes}
      whileHover={hover ? { y: -5, shadow: '0 20px 40px rgba(0,0,0,0.1)' } : {}}
      transition={{ duration: 0.3 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}