import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const nameLetters = "ASISH TAMANG".split("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-slate-900"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Animated background */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-slate-100 via-white to-slate-50 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800"
        initial={{ scale: 1 }}
        animate={{ scale: 1.1 }}
        transition={{ duration: 4, ease: "easeInOut" }}
      />
      
      {/* Name Animation */}
      <div className="relative z-10 overflow-hidden">
        <motion.div className="flex text-6xl md:text-8xl lg:text-9xl font-bold tracking-wider">
          {nameLetters.map((letter, index) => (
            <motion.span
              key={index}
              className="inline-block text-slate-800 dark:text-slate-200"
              initial={{ 
                y: 100,
                opacity: 0,
                rotateX: 90,
                scale: 0.5
              }}
              animate={{ 
                y: 0,
                opacity: 1,
                rotateX: 0,
                scale: 1
              }}
              transition={{
                delay: index * 0.1,
                duration: 0.6,
                ease: "easeOut",
                type: "spring",
                stiffness: 100
              }}
              style={{
                transformOrigin: "bottom center"
              }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.div>
        
        {/* Subtitle animation */}
        <motion.div
          className="text-center mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <div className="h-0.5 w-32 bg-slate-400 dark:bg-slate-500 mx-auto mb-4" />
          <p className="text-xl text-slate-600 dark:text-slate-400 font-light">
            Frontend Developer
          </p>
        </motion.div>
      </div>

      {/* Loading indicator */}
      <motion.div 
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div 
          className="w-1 h-12 bg-slate-400 dark:bg-slate-500 rounded-full"
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;