import React from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, Calendar, User, Code, Globe, Clock, CheckCircle } from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';
import projectsData from '../data/projects.json';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectsData.find(p => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold mb-6">Project not found</h1>
          <p className="text-slate-400 mb-8">The project you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go back home
          </Button>
        </motion.div>
      </div>
    );
  }

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Enhanced Navigation */}
      <motion.nav 
        className="fixed top-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-lg border-b border-slate-800"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="flex items-center gap-3 hover:gap-4 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Portfolio
            </Button>
            
            <div className="flex gap-4">
              {project.liveUrl && (
                <Button
                  size="sm"
                  onClick={() => window.open(project.liveUrl, '_blank')}
                  className="flex items-center gap-2 hover:gap-3 transition-all"
                >
                  <Globe className="w-4 h-4" />
                  Live Demo
                </Button>
              )}
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.open(project.githubUrl, '_blank')}
                className="flex items-center gap-2 hover:gap-3 transition-all"
              >
                <Github className="w-4 h-4" />
                Source Code
              </Button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Enhanced Content */}
      <div className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            animate="animate"
            variants={{
              animate: { transition: { staggerChildren: 0.2 } }
            }}
          >
            {/* Enhanced Header */}
            <motion.div variants={fadeInUp} className="mb-16">
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {project.date}
                </div>
                {project.client && (
                  <>
                    <span>•</span>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {project.client}
                    </div>
                  </>
                )}
                <span>•</span>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {project.duration}
                </div>
                <span>•</span>
                <div className="flex items-center gap-2">
                  <CheckCircle className={`w-4 h-4 ${project.status === 'completed' ? 'text-green-400' : 'text-blue-400'}`} />
                  {project.status}
                </div>
              </div>
              
              <motion.h1 
                className="text-5xl md:text-7xl font-black text-white mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                {project.title}
              </motion.h1>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="mb-8"
              >
                <span className="inline-block px-4 py-2 bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-full text-sm font-medium mb-6">
                  {project.category}
                </span>
                <p className="text-xl text-slate-300 leading-relaxed max-w-4xl">
                  {project.longDescription || project.description}
                </p>
              </motion.div>

              {/* Technologies */}
              <motion.div 
                className="mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech, index) => (
                    <motion.span
                      key={index}
                      className="px-4 py-2 bg-slate-800 border border-slate-700 text-slate-300 rounded-lg font-medium hover:bg-slate-700 hover:border-slate-600 transition-all"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div variants={fadeInUp} className="mb-16">
              <div className="relative overflow-hidden rounded-3xl bg-slate-800 shadow-2xl">
                <motion.img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-96 md:h-[500px] object-cover"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
                
                {/* Floating action buttons */}
                <div className="absolute bottom-8 right-8 flex gap-3">
                  {project.liveUrl && (
                    <Button
                      onClick={() => window.open(project.liveUrl, '_blank')}
                      className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    onClick={() => window.open(project.githubUrl, '_blank')}
                    className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20"
                  >
                    <Github className="w-4 h-4" />
                    Source
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Project Images with Descriptions */}
            {project.images && (
              <motion.div variants={fadeInUp} className="mb-16">
                <h2 className="text-4xl font-bold text-white mb-12 text-center">
                  Project Showcase
                </h2>
                
                <div className="space-y-20">
                  {project.images.map((image, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: index * 0.2 }}
                      viewport={{ once: true }}
                      className={`grid lg:grid-cols-2 gap-12 items-center ${
                        index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                      }`}
                    >
                      <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                        <div className="relative overflow-hidden rounded-2xl bg-slate-800 shadow-xl group">
                          <motion.img
                            src={image.url}
                            alt={image.title}
                            className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                      </div>
                      
                      <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
                          <h3 className="text-2xl font-bold text-white mb-4">
                            {image.title}
                          </h3>
                          <p className="text-slate-300 leading-relaxed mb-6">
                            {image.description}
                          </p>
                          
                          {image.features && (
                            <div>
                              <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-blue-400" />
                                Key Features:
                              </h4>
                              <ul className="space-y-3">
                                {image.features.map((feature, featureIndex) => (
                                  <motion.li 
                                    key={featureIndex} 
                                    className="flex items-start gap-3 text-slate-300"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: featureIndex * 0.1 }}
                                  >
                                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                                    {feature}
                                  </motion.li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Project Details */}
            <motion.div variants={fadeInUp} className="grid lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
                  <h2 className="text-3xl font-bold text-white mb-8">
                    Project Details
                  </h2>
                  
                  {project.sections && project.sections.map((section, index) => (
                    <motion.div 
                      key={index} 
                      className="mb-8"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <div className="w-2 h-6 bg-blue-400 rounded-full" />
                        {section.title}
                      </h3>
                      <div className="prose prose-invert">
                        <p className="text-slate-300 leading-relaxed">
                          {section.content}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Enhanced Sidebar */}
              <div className="space-y-8">
                {/* Project Info */}
                <motion.div
                  className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <User className="w-4 h-4 text-blue-400" />
                    </div>
                    Project Info
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-slate-700">
                      <dt className="text-sm font-medium text-slate-400">Status</dt>
                      <dd>
                        <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                          project.status === 'completed' 
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                            : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                        }`}>
                          {project.status}
                        </span>
                      </dd>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 border-b border-slate-700">
                      <dt className="text-sm font-medium text-slate-400">Duration</dt>
                      <dd className="text-white font-medium">{project.duration}</dd>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 border-b border-slate-700">
                      <dt className="text-sm font-medium text-slate-400">Role</dt>
                      <dd className="text-white font-medium">{project.role}</dd>
                    </div>

                    {project.client && (
                      <div className="flex justify-between items-center py-2">
                        <dt className="text-sm font-medium text-slate-400">Client</dt>
                        <dd className="text-white font-medium">{project.client}</dd>
                      </div>
                    )}
                  </div>
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                  className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <ExternalLink className="w-4 h-4 text-blue-400" />
                    </div>
                    Quick Actions
                  </h3>
                  
                  <div className="space-y-3">
                    {project.liveUrl && (
                      <Button
                        className="w-full justify-center"
                        onClick={() => window.open(project.liveUrl, '_blank')}
                      >
                        <Globe className="w-4 h-4 mr-2" />
                        Visit Live Site
                      </Button>
                    )}
                    
                    <Button
                      variant="outline"
                      className="w-full justify-center"
                      onClick={() => window.open(project.githubUrl, '_blank')}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      View Source Code
                    </Button>
                    
                    <Button
                      variant="ghost"
                      className="w-full justify-center"
                      onClick={() => navigate('/#projects')}
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back to Projects
                    </Button>
                  </div>
                </motion.div>

                {/* Next Project Suggestion */}
                <motion.div
                  className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-bold text-white mb-4">
                    Explore More
                  </h3>
                  <p className="text-slate-300 text-sm mb-4">
                    Check out other projects and see what else I've been working on.
                  </p>
                  <Button
                    variant="outline"
                    className="w-full justify-center"
                    onClick={() => navigate('/')}
                  >
                    View All Projects
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}