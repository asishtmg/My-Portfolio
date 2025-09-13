import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, Github, Eye, Play, ArrowUpRight } from 'lucide-react';
import Button from './ui/Button';
import projectsData from '../data/projects.json';

export default function Projects() {
  const navigate = useNavigate();
  const [hoveredProject, setHoveredProject] = useState(null);

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const handleProjectClick = (projectId) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <section id="projects" className="min-h-screen relative overflow-hidden transition-colors duration-300 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white">
      {/* Background with theme support */}
      <div className="absolute inset-0 transition-colors duration-300 bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Animated background particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full transition-colors duration-300 bg-blue-600/20 dark:bg-blue-400/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
        
        {/* Grid overlay */}
        <div 
          className="absolute inset-0 transition-opacity duration-300 opacity-10 dark:opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.1) 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={{
            animate: { transition: { staggerChildren: 0.2 } }
          }}
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="mb-20">
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-3">
                <motion.div 
                  className="w-3 h-3 bg-blue-500 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <div className="w-8 h-8 border-2 border-slate-300 dark:border-white/20 rounded-full flex items-center justify-center transition-colors duration-300">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  >
                    ✦
                  </motion.div>
                </div>
              </div>
              <span className="text-sm uppercase tracking-widest font-medium transition-colors duration-300 text-slate-600 dark:text-slate-400">
                SELECTED PROJECTS
              </span>
            </div>
            
            <motion.h2 
              className="text-5xl md:text-7xl font-black mb-4 transition-colors duration-300 text-slate-900 dark:text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Featured Work
            </motion.h2>
            <motion.p 
              className="text-xl max-w-2xl transition-colors duration-300 text-slate-600 dark:text-slate-400"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Showcasing innovative solutions and technical expertise through real-world applications
            </motion.p>
          </motion.div>

          {/* Projects Layout */}
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Side - Project List */}
            <motion.div variants={fadeInUp} className="space-y-12">
              {projectsData.map((project, index) => (
                <motion.div
                  key={project.id}
                  className="group cursor-pointer transition-all duration-500"
                  onMouseEnter={() => setHoveredProject(index)}
                  onMouseLeave={() => setHoveredProject(null)}
                  onClick={() => handleProjectClick(project.id)}
                  whileHover={{ x: 15 }}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <div className="flex items-start gap-8">
                    {/* Project Number */}
                    <div className="flex-shrink-0 relative">
                      <motion.span 
                        className={`text-5xl md:text-6xl font-black transition-all duration-500 ${
                          hoveredProject === index 
                            ? 'text-blue-500 scale-110' 
                            : 'text-slate-300 dark:text-slate-600 group-hover:text-blue-500 dark:group-hover:text-blue-400'
                        }`}
                        whileHover={{ scale: 1.1 }}
                      >
                        {String(index + 1).padStart(2, '0')}.
                      </motion.span>
                      {hoveredProject === index && (
                        <motion.div
                          className="absolute -inset-2 bg-blue-500/20 rounded-lg blur-xl"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </div>

                    {/* Project Info */}
                    <div className="flex-1 min-w-0">
                      <motion.div
                        initial={{ y: 20 }}
                        whileHover={{ y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h3 className={`text-3xl md:text-5xl lg:text-6xl font-black mb-3 transition-all duration-500 ${
                          hoveredProject === index 
                            ? 'text-slate-900 dark:text-white'
                            : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200'
                        }`}>
                          {project.title}
                        </h3>
                        
                        <p className="text-blue-500 text-lg font-medium mb-3 group-hover:text-blue-400 transition-colors">
                          {project.subtitle}
                        </p>

                        <p className="text-base mb-6 leading-relaxed transition-colors duration-300 text-slate-600 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-400">
                          {project.description}
                        </p>

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.technologies.slice(0, 4).map((tech, techIndex) => (
                            <motion.span
                              key={techIndex}
                              className="text-xs px-3 py-1.5 border rounded-full transition-all duration-300 bg-white/50 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 group-hover:bg-slate-100 dark:group-hover:bg-slate-700/50 group-hover:border-slate-400 dark:group-hover:border-slate-600 group-hover:text-slate-700 dark:group-hover:text-slate-300"
                              whileHover={{ scale: 1.05, y: -2 }}
                            >
                              {tech}
                            </motion.span>
                          ))}
                          {project.technologies.length > 4 && (
                            <span className="text-xs px-3 py-1.5 rounded-full transition-colors duration-300 bg-blue-500/10 border border-blue-500/20 text-blue-500 dark:text-blue-400">
                              +{project.technologies.length - 4}
                            </span>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <motion.div 
                          className="flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500"
                          initial={{ y: 20 }}
                          whileHover={{ y: 0 }}
                        >
                          {project.liveUrl && (
                            <Button
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                window.open(project.liveUrl, '_blank');
                              }}
                              className="flex items-center gap-2 text-xs hover:gap-3 transition-all"
                            >
                              <Play className="w-3 h-3" />
                              Live Demo
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleProjectClick(project.id)}
                            className="flex items-center gap-2 text-xs hover:gap-3 transition-all"
                          >
                            <ArrowUpRight className="w-3 h-3" />
                            Details
                          </Button>
                        </motion.div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Right Side - Project Preview (Only on hover) */}
            <motion.div variants={fadeInUp} className="lg:sticky lg:top-20">
              <div className="relative h-96 lg:h-[500px]">
                <AnimatePresence mode="wait">
                  {hoveredProject !== null && (
                    <motion.div
                      key={hoveredProject}
                      initial={{ opacity: 0, x: 100, rotateY: 20, scale: 0.9 }}
                      animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -100, rotateY: -20, scale: 0.9 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                      className="absolute inset-0 group perspective-1000"
                    >
                      {/* Project Image Container */}
                      <div className="relative overflow-hidden rounded-3xl shadow-2xl transform-gpu h-full">
                        {/* Animated glow effect */}
                        <motion.div 
                          className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-purple-500/30 opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-3xl blur-2xl"
                          animate={{ 
                            scale: [1, 1.05, 1],
                            rotate: [0, 1, 0] 
                          }}
                          transition={{ duration: 4, repeat: Infinity }}
                        />
                        
                        {/* Main Image */}
                        <div className="relative z-10 h-full overflow-hidden rounded-3xl border transition-colors duration-300 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700/50">
                          <motion.img
                            src={projectsData[hoveredProject].thumbnail}
                            alt={projectsData[hoveredProject].title}
                            className="w-full h-full object-cover transition-all duration-700"
                            whileHover={{ scale: 1.05 }}
                          />
                          
                          {/* Overlay */}
                          <div className="absolute inset-0 transition-all duration-500 bg-gradient-to-t from-slate-900/80 dark:from-slate-900/90 via-slate-900/10 dark:via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100">
                            <div className="absolute bottom-8 left-8 right-8">
                              <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                whileHover={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.3 }}
                              >
                                <span className="text-blue-400 text-sm font-medium mb-2 block">
                                  {projectsData[hoveredProject].category}
                                </span>
                                <h4 className="text-3xl font-bold text-white mb-3">
                                  {projectsData[hoveredProject].title}
                                </h4>
                                <p className="text-slate-300 text-sm leading-relaxed">
                                  {projectsData[hoveredProject].description}
                                </p>
                              </motion.div>
                            </div>
                          </div>

                          {/* Badges */}
                          <div className="absolute top-6 right-6 flex gap-2">
                            <span className="px-3 py-1.5 text-xs font-medium bg-green-500/90 backdrop-blur-sm text-white rounded-full border border-green-400/20">
                              {projectsData[hoveredProject].status}
                            </span>
                          </div>

                          <div className="absolute top-6 left-6">
                            <span className="px-3 py-1.5 text-xs font-medium bg-blue-600/90 backdrop-blur-sm text-white rounded-full border border-blue-400/20">
                              {projectsData[hoveredProject].year}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Project Details Card */}
                      <motion.div 
                        className="mt-8 p-6 backdrop-blur-xl rounded-2xl border shadow-xl transition-colors duration-300 bg-white/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700/50"
                        whileHover={{ y: -5, scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h5 className="text-xl font-bold mb-2 transition-colors duration-300 text-slate-900 dark:text-white">
                              {projectsData[hoveredProject].title}
                            </h5>
                            <span className="text-blue-500 text-sm font-medium">
                              {projectsData[hoveredProject].category}
                            </span>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => handleProjectClick(projectsData[hoveredProject].id)}
                            className="flex items-center gap-2 hover:gap-3 transition-all"
                          >
                            <Eye className="w-4 h-4" />
                            View
                          </Button>
                        </div>
                        
                        <p className="text-sm leading-relaxed mb-4 transition-colors duration-300 text-slate-600 dark:text-slate-400">
                          {projectsData[hoveredProject].description}
                        </p>

                        {/* Technology stack */}
                        <div className="flex flex-wrap gap-2">
                          {projectsData[hoveredProject].technologies.slice(0, 4).map((tech, index) => (
                            <span
                              key={index}
                              className="text-xs px-2 py-1 rounded border transition-colors duration-300 bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-600/30"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}