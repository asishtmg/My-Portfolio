import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Snowfall({ darkMode = false }) {
  const [snowflakes, setSnowflakes] = useState([]);

  useEffect(() => {
    const createSnowflake = () => ({
      id: Math.random(),
      x: Math.random() * window.innerWidth,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
      opacity: Math.random() * 0.6 + 0.4
    });

    const generateSnowflakes = () => {
      const flakes = [];
      for (let i = 0; i < 50; i++) {
        flakes.push(createSnowflake());
      }
      setSnowflakes(flakes);
    };

    generateSnowflakes();

    const interval = setInterval(() => {
      setSnowflakes(prev => [
        ...prev.slice(-49),
        createSnowflake()
      ]);
    }, 200);

    return () => clearInterval(interval);
  }, []);

  // Determine snowflake color based on theme
  const snowflakeColor = darkMode ? 'bg-white' : 'bg-blue-400';

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {snowflakes.map((flake) => (
        <motion.div
          key={flake.id}
          className={`absolute rounded-full ${snowflakeColor}`}
          style={{
            width: flake.size,
            height: flake.size,
            left: flake.x,
            opacity: flake.opacity
          }}
          initial={{ y: -10 }}
          animate={{ 
            y: window.innerHeight + 10,
            x: flake.x + Math.sin(flake.id) * 100
          }}
          transition={{
            duration: flake.duration,
            delay: flake.delay,
            ease: 'linear',
            repeat: Infinity
          }}
        />
      ))}
    </div>
  );
}