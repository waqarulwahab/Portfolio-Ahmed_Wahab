import { PROJECTS } from '../data/projects'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const platforms = ['All', 'Mobile', 'Web', 'Desktop']

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(project => project.platform === filter)

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-transparent to-cyan-500/5"></div>
        
        <div className="relative mx-auto max-w-7xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-block rounded-full bg-gradient-to-r from-primary-500/20 to-cyan-500/20 px-6 py-2 text-sm font-medium text-primary-300 ring-1 ring-primary-500/30 backdrop-blur mb-6"
            >
              ✨ My Portfolio
            </motion.span>

            <h1 className="text-6xl font-black text-white lg:text-7xl xl:text-8xl mb-6">
              <span className="bg-gradient-to-r from-white via-primary-200 to-primary-400 bg-clip-text text-transparent drop-shadow-2xl">
                Projects
              </span>
            </h1>
            
            <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-400 leading-relaxed">
              Crafting digital experiences with passion, precision, and cutting-edge technology
            </p>

            {/* Filter Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12 flex flex-wrap justify-center gap-3"
            >
              {platforms.map((platform) => (
                <button
                  key={platform}
                  onClick={() => setFilter(platform)}
                  className={`rounded-full px-6 py-3 font-medium transition-all duration-300 ${
                    filter === platform
                      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25 scale-105'
                      : 'bg-neutral-800/50 text-neutral-300 hover:bg-neutral-700/50 hover:text-white backdrop-blur'
                  }`}
                >
                  {platform}
                </button>
              ))}
            </motion.div>
          </motion.div>
        </div>
        
        {/* Background Effects */}
        <div className="absolute top-1/4 left-10 h-32 w-32 rounded-full bg-primary-500/10 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-16 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 right-1/4 h-24 w-24 rounded-full bg-violet-500/10 blur-2xl animate-pulse"></div>
      </section>

      {/* Projects Grid */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4">
          <motion.div
            layout
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 60 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -60 }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  rotateY: 2,
                  transition: { duration: 0.2 }
                }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 120
                }}
                className="group relative h-[520px] overflow-hidden rounded-2xl border border-neutral-800/30 bg-gradient-to-br from-neutral-900/80 to-neutral-800/40 backdrop-blur-xl hover:border-primary-500/30 transition-all duration-300"
              >
                {/* Background Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Project Header with Icon */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center">
                  {/* Animated Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-cyan-500/20"></div>
                    <div className="absolute top-4 left-4 h-8 w-8 rounded-full bg-primary-400/20 animate-pulse"></div>
                    <div className="absolute bottom-6 right-6 h-6 w-6 rounded-full bg-cyan-400/20 animate-pulse delay-300"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-32 w-32 rounded-full bg-gradient-to-br from-primary-500/10 to-cyan-500/10 blur-xl"></div>
                  </div>

                  {/* Platform Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative z-10 text-7xl filter drop-shadow-lg"
                  >
                    {project.platform === 'Mobile' ? '📱' : 
                     project.platform === 'Web' ? '🌐' : 
                     project.platform === 'Desktop' ? '💻' : '🚀'}
                  </motion.div>
                  
                  {/* Platform Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="rounded-full bg-black/30 px-3 py-1 text-xs font-bold text-primary-300 backdrop-blur border border-primary-500/30">
                      {project.platform}
                    </span>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-cyan-500 to-primary-500"></div>
                </div>

                {/* Content Section - Fixed Height */}
                <div className="flex flex-col h-[272px] p-6">
                  {/* Title */}
                  <h3 className="text-xl font-bold text-white group-hover:text-primary-200 transition-colors duration-300 line-clamp-2">
                    {project.title}
                  </h3>
                  
                  {/* Description - Fixed Height */}
                  <p className="mt-3 text-sm text-neutral-400 leading-relaxed line-clamp-3 flex-shrink-0 h-[60px] group-hover:text-neutral-300 transition-colors duration-300">
                    {project.description}
                  </p>

                  {/* Technologies - Fixed Height */}
                  <div className="mt-4 flex-1 max-h-[60px] overflow-hidden">
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 4).map((tech, techIndex) => (
                          <span
                            key={tech}
                            className="rounded-full bg-neutral-800/60 px-2 py-1 text-xs font-medium text-neutral-300 ring-1 ring-neutral-700/50 hover:bg-primary-500/10 hover:ring-primary-500/30 hover:text-primary-300 transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies && project.technologies.length > 4 && (
                          <span className="rounded-full bg-neutral-700/60 px-2 py-1 text-xs font-medium text-neutral-400">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Key Features - Fixed Height */}
                  <div className="mt-4 flex-1 max-h-[60px] overflow-hidden">
                    {project.highlights && project.highlights.length > 0 && (
                      <div className="space-y-1">
                        {project.highlights.slice(0, 2).map((highlight, highlightIndex) => (
                          <div key={highlightIndex} className="flex items-start gap-2 text-xs text-neutral-500">
                            <span className="text-primary-400 mt-1 text-xs">▸</span>
                            <span className="line-clamp-1">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Action Buttons - Fixed Position */}
                  <div className="mt-4 flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 rounded-lg bg-gradient-to-r from-primary-500/20 to-primary-600/20 py-2.5 text-sm font-semibold text-primary-300 ring-1 ring-primary-500/30 backdrop-blur hover:from-primary-500/30 hover:to-primary-600/30 hover:ring-primary-400/50 transition-all duration-300"
                    >
                      View Project
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="rounded-lg bg-neutral-800/60 p-2.5 text-neutral-400 ring-1 ring-neutral-700/50 backdrop-blur hover:bg-neutral-700/60 hover:text-white transition-all duration-300"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-white mb-2">No Projects Found</h3>
              <p className="text-neutral-400">Try selecting a different category</p>
            </motion.div>
          )}

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-20 text-center"
          >
            <div className="relative rounded-2xl border border-neutral-800/50 bg-gradient-to-br from-neutral-900/60 to-neutral-800/40 p-12 backdrop-blur-xl">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/5 to-cyan-500/5"></div>
              <div className="relative">
                <h3 className="text-3xl font-bold text-white mb-4">Ready to Start Your Project?</h3>
                <p className="text-neutral-400 mb-8 max-w-2xl mx-auto text-lg">
                  Let's bring your vision to life with cutting-edge technology and exceptional design
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-8 py-4 font-semibold text-white shadow-xl hover:bg-primary-600 hover:shadow-primary-500/25 transition-all duration-300"
                  >
                    Start Project
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 rounded-xl border border-neutral-600 px-8 py-4 font-semibold text-white hover:bg-neutral-800/50 transition-all duration-300"
                  >
                    View Resume
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
