import React from 'react';
import { motion } from 'framer-motion';
import Card from './ui/Card';
import skillsData from '../data/skills.json';

export default function Skills() {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.5, rotateY: 90 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      rotateY: 0,
      transition: { type: "spring", stiffness: 300, damping: 20 }
    }
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={{
            animate: { transition: { staggerChildren: 0.1 } }
          }}
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <motion.h2 
              className="text-5xl md:text-7xl font-black mb-6 text-slate-900 dark:text-white"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            >
              SKILLS
            </motion.h2>
            <motion.p 
              className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Technologies I master to build incredible experiences
            </motion.p>
          </motion.div>

          {/* Skills Grid - All skills in one flowing grid */}
          <motion.div 
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6"
            variants={{
              animate: { transition: { staggerChildren: 0.05 } }
            }}
          >
            {skillsData.categories.map((category) => 
              category.skills.map((skill, skillIndex) => (
                <motion.div
                  key={`${category.name}-${skillIndex}`}
                  variants={skillVariants}
                  whileHover={{ 
                    scale: 1.15, 
                    rotateY: 15,
                    z: 50,
                    transition: { type: "spring", stiffness: 400, damping: 10 }
                  }}
                  className="group perspective-1000"
                >
                  <div className="relative transform-gpu transition-all duration-300 hover:shadow-2xl">
                    {/* Simple border effect */}
                    <div className="absolute inset-0 bg-blue-600 rounded-2xl opacity-0 group-hover:opacity-20 blur-sm transition-all duration-300"></div>
                    
                    {/* Main card */}
                    <div className="relative bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-all duration-300">
                      
                      {/* Icon with floating animation */}
                      <motion.div 
                        className="text-4xl mb-3 flex justify-center"
                        whileHover={{ y: -5, rotateZ: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {skill.icon}
                      </motion.div>
                      
                      {/* Skill name */}
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm text-center group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 leading-tight">
                        {skill.name}
                      </h4>

                      {/* Animated dots */}
                      <div className="flex justify-center mt-3 space-x-1">
                        {[0, 1, 2].map((dot) => (
                          <motion.div
                            key={dot}
                            className="w-1 h-1 bg-slate-400 dark:bg-slate-600 rounded-full group-hover:bg-blue-500"
                            animate={{
                              scale: [1, 1.5, 1],
                              opacity: [0.5, 1, 0.5]
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: dot * 0.2
                            }}
                          />
                        ))}
                      </div>

                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 skew-x-12 transform translate-x-full group-hover:-translate-x-full transition-transform duration-1000 rounded-2xl"></div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>

          {/* Simple stats */}
          <motion.div 
            className="flex justify-center mt-20"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <div className="bg-blue-600 rounded-full px-8 py-4 text-white font-bold shadow-2xl">
              <span className="text-2xl">
                {skillsData.categories.reduce((total, cat) => total + cat.skills.length, 0)}+
              </span>
              <span className="ml-2 text-sm uppercase tracking-wider">Technologies Mastered</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}