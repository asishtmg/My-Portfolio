import React from 'react';
import { motion } from 'framer-motion';
import { Download, ChevronDown, Sun, Moon } from 'lucide-react';
import Button from './ui/Button';

const Hero = ({ darkMode, toggleDarkMode }) => {
  const scrollToContact = () => {
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Function to open Gmail with pre-filled recipient
  const openGmail = () => {
    const email = 'asishempire5634@gmail.com';
    const subject = 'Hiring Inquiry';
    const body = 'Hello Asish, I would like to discuss potential employment opportunities.';
    
    // Create Gmail URL
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open Gmail in a new tab
    window.open(gmailUrl, '_blank');
  };

  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = '/cv-lhachhen-lama.pdf';
    link.download = 'asish_CV.pdf';
    link.click();
  };

  return (
    <motion.section 
      id="hero" 
      className="relative min-h-screen flex items-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      {/* Theme Toggle */}
      <motion.button
        onClick={toggleDarkMode}
        className="fixed top-6 right-6 z-40 p-3 rounded-full bg-white/90 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </motion.button>

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-black" />
      
      {/* Animated particles/dots */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/20 dark:bg-blue-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Left side email text - ROTATED 90 degrees like in the image - HIDDEN ON MOBILE */}
      <motion.div 
        className="fixed left-6 top-1/2 -translate-y-1/2 z-30 hidden md:block"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <div className="transform -rotate-90 origin-center">
          <span className="text-slate-800 dark:text-slate-400 text-sm -ml-10 tracking-widest font-serif whitespace-nowrap">
            asishempire5634@gmail.com
          </span>
        </div>
      </motion.div>

      {/* Right side stats - ABSOLUTE positioning, only shows on hero page - HIDDEN ON MOBILE */}
      <motion.div 
        className="absolute right-8 top-1/2 -translate-y-1/2 z-20 space-y-8 hidden md:block"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <div className="text-right">
          <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400">4+</div>
          <div className="text-slate-600 dark:text-slate-400 text-xs tracking-wider">months of Experience</div>
        </div>
        <div className="text-right">
          <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400">2+</div>
          <div className="text-slate-600 dark:text-slate-400 text-xs tracking-wider">Completed Projects</div>
        </div>
        <div className="text-right">
          <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400">5k+</div>
          <div className="text-slate-600 dark:text-slate-400 text-xs tracking-wider">Hours Worked</div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 sm:px-12 lg:px-16 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl"
        >
          {/* Large Frontend Developer Title - Reduced font size */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black leading-none">
              <span className="text-blue-600 dark:text-blue-400">FRONTEND</span>
              <br />
              <span className="text-slate-800 dark:text-slate-100">DEVELOPER</span>
            </h2>
          </motion.div>

          {/* Introduction */}
          <motion.div
            className="mb-6 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-4">
  Hi! I'm <span className="text-slate-800 dark:text-white font-semibold">Asish Tamang</span>.<br />
  A Frontend Developer crafting <br className="sm:hidden" /> responsive and user-friendly web experiences.
</p>

<p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
  Always learning, always building.<br className="sm:hidden" /> Bringing ideas to life on the web.
</p>

          </motion.div>

          {/* Name Animation - Reduced font size */}
          <motion.div
            className="mb-8 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div className="text-xl md:text-2xl font-bold tracking-wider opacity-20">
              {"Asish".split("").map((letter, index) => (
                <motion.span
                  key={index}
                  className="inline-block text-slate-400 dark:text-slate-600"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 0.2 }}
                  transition={{
                    delay: 1 + index * 0.05,
                    duration: 0.6,
                    ease: "easeOut"
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* CTA Buttons - Using imported Button component */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            {/* Changed onClick from scrollToContact to openGmail */}
            <Button
              onClick={openGmail}
              variant="primary"
              size="lg"
              className="min-w-[160px]"
            >
              HIRE ME
            </Button>
            <Button
              onClick={downloadCV}
              variant="outline"
              size="lg"
              className="flex items-center gap-3 min-w-[160px] justify-center"
            >
              <Download className="w-5 h-5" />
              DOWNLOAD CV
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 cursor-pointer"
          onClick={scrollToContact}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Hero;