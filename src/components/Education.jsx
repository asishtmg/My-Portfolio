import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import Card from './ui/Card';
import educationData from '../data/education.json';

export default function Education() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={{
            animate: { transition: { staggerChildren: 0.3 } }
          }}
        >
          {/* Section Title */}
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Education
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              My academic journey and learning milestones
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-purple-600" />

            <div className="space-y-12">
              {educationData.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <motion.div 
                    className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-white dark:border-gray-900"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                  />

                  {/* Content */}
                  <div className="ml-20">
                    <Card className="p-6 lg:p-8" hover gradient>
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                        <div className="flex items-center gap-3 mb-2 lg:mb-0">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                            <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
                              {edu.degree}
                            </h3>
                            <p className="text-blue-600 dark:text-blue-400 font-medium">
                              {edu.institution}
                            </p>
                          </div>
                        </div>
                        
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          <div className="flex items-center gap-1 mb-1">
                            <Calendar className="w-4 h-4" />
                            {edu.year}
                          </div>
                          {edu.location && (
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {edu.location}
                            </div>
                          )}
                        </div>
                      </div>

                      {edu.description && (
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                          {edu.description}
                        </p>
                      )}

                      {edu.highlights && edu.highlights.length > 0 && (
                        <div className="space-y-2">
                          <h4 className="font-semibold text-gray-900 dark:text-white">
                            Key Highlights:
                          </h4>
                          <ul className="space-y-1">
                            {edu.highlights.map((highlight, idx) => (
                              <motion.li
                                key={idx}
                                className="flex items-start gap-2 text-gray-600 dark:text-gray-300"
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                              >
                                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                                {highlight}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {edu.grade && (
                        <div className="mt-4 inline-flex items-center px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-medium">
                          Grade: {edu.grade}
                        </div>
                      )}
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}