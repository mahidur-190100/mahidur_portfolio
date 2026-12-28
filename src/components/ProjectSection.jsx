import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import Projects from './Projects'
import HardwareProjects from './HardwareProjects'

const ProjectSection = () => {
  const [activeTab, setActiveTab] = useState('software')

  return (
    <section id="projects" className="section-shell py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-violet-400 bg-clip-text text-transparent">
              MY PROJECTS
            </span>
          </h2>
          <p className="text-slate-400 mt-4">
            Explore my software and hardware projects
          </p>
        </div>

        {/* Project Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-xl bg-slate-900/70 border border-white/10">

            <button
              onClick={() => setActiveTab('software')}
              className={`px-5 sm:px-8 py-3 rounded-lg text-sm sm:text-base font-semibold transition-all ${
                activeTab === 'software'
                  ? 'bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Software Projects
            </button>

            <button
              onClick={() => setActiveTab('hardware')}
              className={`px-5 sm:px-8 py-3 rounded-lg text-sm sm:text-base font-semibold transition-all ${
                activeTab === 'hardware'
                  ? 'bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Hardware Projects
            </button>

          </div>
        </div>

        {/* Project Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'software' ? (
              <Projects />
            ) : (
              <HardwareProjects />
            )}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  )
}

export default ProjectSection