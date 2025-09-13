import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './hooks/useTheme';

// Components
import Navbar from './components/Navbar';
import Snowfall from './components/Snowfall';
import LoadingScreen from './components/LoadingScreen';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectDetail from './components/ProjectDetail';
import Footer from './components/Footer';

function Portfolio() {
  const [showLoading, setShowLoading] = useState(true);
  const { theme, toggleTheme } = useTheme();

  const handleLoadingComplete = () => {
    setShowLoading(false);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <AnimatePresence mode="wait">
        {showLoading ? (
          <LoadingScreen key="loading" onComplete={handleLoadingComplete} />
        ) : (
          <motion.div key="portfolio">
            {/* Navigation - only show after loading */}
            <Navbar />
            
            {/* Snowfall Effect with theme prop */}
            <Snowfall darkMode={theme === 'dark'} />

            {/* Main Content */}
            <div className="relative">
              <Hero darkMode={theme === 'dark'} toggleDarkMode={toggleTheme} />
              <About />
              <Education />
              <Skills />
              {/* FIXED: Removed darkMode prop - using global dark mode */}
              <Projects />
              <Footer />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function App() {
  const { theme } = useTheme();

  useEffect(() => {
    // Apply theme to document
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <Router>
      <div className={theme}>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;