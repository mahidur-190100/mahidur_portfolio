import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaExternalLinkAlt, FaGithub, FaServer, FaGlobe } from 'react-icons/fa'

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 })

  const projects = [
    {
      title: 'Public Infrastructure Issue Reporting System',
      description: 'A Full-Stack web application that allows citizens to report public infrastructure problems and enables govt admins and staff to manage, track and resolve these issues efficiently.',
      tags: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind'],
      links: {
        live: 'https://dancing-malasada-a53a98.netlify.app/',
        client: 'https://github.com/mahidur-190100/public-infra-report',
        server: 'https://github.com/mahidur-190100/public-infra-report-server'
      },
      image: 'https://i.ibb.co.com/spxyBgYV/Chat-GPT-Image-Jan-17-2026-09-59-44-PM.png'
    },
    {
      title: 'Emergency Service Web App',
      description: 'A responsive emergency contact platform built with HTML, CSS, and Tailwind CSS that allows users to call emergency numbers using a point-based system.',
      tags: ['HTML', 'CSS', 'Tailwind', 'JavaScript'],
      links: {
        live: 'https://mahidur-190100.github.io/emergency-hotline/',
        github: 'https://github.com/mahidur-190100/emergency-hotline'
      },
      image: 'https://i.ibb.co.com/fzBQ7d7b/Chat-GPT-Image-Jan-17-2026-10-07-54-PM.jpg'
    }
  ]

  const ProjectLink = ({ href, icon, children, variant = 'default' }) => {
    const variants = {
      primary: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20',
      purple: 'bg-violet-500/10 text-violet-200 border border-violet-400/[0.15] hover:bg-violet-500/[0.15]',
      green: 'bg-emerald-500/10 text-emerald-200 border border-emerald-400/[0.15] hover:bg-emerald-500/[0.15]',
      default: 'bg-white/[0.04] text-slate-200 border border-white/[0.06] hover:bg-white/[0.07]'
    }

    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.98 }}
        className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${variants[variant]}`}
      >
        {icon}{children}
      </motion.a>
    )
  }

  return (
    <section id="projects" className="section-shell py-24 sm:py-28 px-4 sm:px-6 scroll-mt-24" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-[0.22em] uppercase text-violet-300 bg-violet-400/[0.07] border border-violet-300/10 mb-4">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white via-blue-200 to-violet-400 bg-clip-text text-transparent">PROJECTS</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mt-4">Showcasing my best work and recent projects</p>
        </motion.div>

        <div className="space-y-7">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 38 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: index * 0.12 }}
              className="group glass-card rounded-[2rem] overflow-hidden"
            >
              <div className="grid lg:grid-cols-[0.86fr_1.14fr] min-h-[360px]">
                <div className="relative overflow-hidden min-h-[260px] lg:min-h-full bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950/70 via-slate-950/10 to-transparent" />
                  <div className="absolute top-5 left-5 w-11 h-11 rounded-2xl bg-slate-950/70 border border-white/10 backdrop-blur-lg flex items-center justify-center text-cyan-300">
                    <span className="text-sm font-black">0{index + 1}</span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                  <div className="flex items-start justify-between gap-5 mb-4">
                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">{project.title}</h3>
                    {project.links.live && (
                      <a href={project.links.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`} className="hidden sm:flex shrink-0 w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] items-center justify-center text-slate-500 hover:text-cyan-300 hover:border-cyan-300/[0.15] transition-colors">
                        <FaExternalLinkAlt size={13} />
                      </a>
                    )}
                  </div>

                  <p className="text-slate-400 leading-7 mb-6">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-7">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1.5 rounded-lg bg-cyan-400/[0.055] text-cyan-200 border border-cyan-300/10 text-xs font-semibold">{tag}</span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {project.links.live && <ProjectLink href={project.links.live} icon={<FaGlobe />} variant="primary">Live Demo</ProjectLink>}
                    {project.links.github && <ProjectLink href={project.links.github} icon={<FaGithub />}>GitHub</ProjectLink>}
                    {project.links.client && <ProjectLink href={project.links.client} icon={<FaGithub />} variant="purple">Client Code</ProjectLink>}
                    {project.links.server && <ProjectLink href={project.links.server} icon={<FaServer />} variant="green">Server Code</ProjectLink>}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
