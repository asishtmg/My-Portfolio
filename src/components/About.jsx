import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Rocket, Heart } from 'lucide-react';
import Card from './ui/Card';
import aboutData from '../data/about.json';

export default function About() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerChildren}
        >
          {/* Section Title */}
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              About Me
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Passionate developer crafting digital experiences
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Bio */}
            <motion.div variants={fadeInUp}>
              <div className="p-1 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 rounded-xl">
                <Card className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    {aboutData.title}
                  </h3>
                  
                  <div className="space-y-4">
                    {aboutData.description.map((paragraph, index) => (
                      <motion.p 
                        key={index}
                        className="text-gray-600 dark:text-gray-300 leading-relaxed"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        {paragraph}
                      </motion.p>
                    ))}
                  </div>

                  {/* Contact Info */}
                  <div className="mt-8 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">Email</p>
                        <p className="text-blue-600 dark:text-blue-400">{aboutData.contact.email}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">Phone</p>
                        <p className="text-blue-600 dark:text-blue-400">{aboutData.contact.phone}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>

            {/* Right Column - Stats & Interests */}
            <motion.div variants={fadeInUp} className="space-y-8">
              {/* Stats */}
              <div className="grid grid-cols-2 gap-5">
                {aboutData.stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="p-6 text-center" hover>
                      <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                        {stat.value}
                      </div>
                      <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">
                        {stat.label}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Interests */}
              <div className="p-1 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 rounded-xl">
                <Card className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-5">
                    What I Love
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {aboutData.interests.map((interest, index) => {
                      const icons = { Code, Palette, Rocket, Heart };
                      const Icon = icons[interest.icon] || Code;
                      
                      return (
                        <motion.div
                          key={index}
                          className="flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-gray-700 shadow-sm border border-gray-100 dark:border-gray-600"
                          whileHover={{ scale: 1.03 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                          <span className="text-gray-700 dark:text-gray-300 font-medium">
                            {interest.name}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </Card>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}