
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

import {
  FaCss3Alt,
  FaDatabase,
  FaFigma,
  FaFire,
  FaGitAlt,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaPython,
  FaReact,
  FaUsers,
  FaCode,
  FaLightbulb,
  FaPaintBrush,
  FaServer,
  FaCloud,
  FaTerminal,
  FaMobileAlt,
  FaGlobe
} from 'react-icons/fa'

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.08
  })

  const skillsByCategory = {
    Frontend: [
      {
        name: 'JavaScript (ES6+)',
        icon: <FaJs />,
        accent: 'from-yellow-400/20 to-amber-500/5',
        text: 'text-yellow-300'
      },
      {
        name: 'TypeScript',
        icon: <FaCode />,
        accent: 'from-blue-400/20 to-indigo-500/5',
        text: 'text-blue-300'
      },
      {
        name: 'React.js',
        icon: <FaReact />,
        accent: 'from-cyan-400/20 to-blue-500/5',
        text: 'text-cyan-300'
      },
      {
        name: 'Tailwind CSS',
        icon: <FaCss3Alt />,
        accent: 'from-sky-400/20 to-cyan-500/5',
        text: 'text-sky-300'
      },
      {
        name: 'HTML5',
        icon: <FaHtml5 />,
        accent: 'from-orange-400/20 to-red-500/5',
        text: 'text-orange-300'
      },
      {
        name: 'CSS3',
        icon: <FaCss3Alt />,
        accent: 'from-blue-400/20 to-indigo-500/5',
        text: 'text-blue-300'
      }
    ],

    Backend: [
      {
        name: 'Node.js',
        icon: <FaNodeJs />,
        accent: 'from-green-400/20 to-emerald-500/5',
        text: 'text-green-300'
      },
      {
        name: 'Express.js',
        icon: <FaServer />,
        accent: 'from-slate-300/[0.15] to-slate-500/5',
        text: 'text-slate-200'
      },
      {
        name: 'REST APIs',
        icon: <FaDatabase />,
        accent: 'from-blue-400/20 to-cyan-500/5',
        text: 'text-blue-300'
      }
    ],

    Database: [
      {
        name: 'MongoDB',
        icon: <FaDatabase />,
        accent: 'from-emerald-400/20 to-green-500/5',
        text: 'text-emerald-300'
      },
      {
        name: 'PostgreSQL',
        icon: <FaDatabase />,
        accent: 'from-blue-400/20 to-indigo-500/5',
        text: 'text-blue-300'
      },
      {
        name: 'MySQL',
        icon: <FaDatabase />,
        accent: 'from-sky-400/20 to-blue-500/5',
        text: 'text-sky-300'
      },
      {
        name: 'SQL',
        icon: <FaDatabase />,
        accent: 'from-cyan-400/20 to-blue-500/5',
        text: 'text-cyan-300'
      }
    ],

    'Tools & Technologies': [
      {
        name: 'Git & GitHub',
        icon: <FaGitAlt />,
        accent: 'from-orange-400/20 to-red-500/5',
        text: 'text-orange-300'
      },
      {
        name: 'VS Code',
        icon: <FaCode />,
        accent: 'from-blue-400/20 to-cyan-500/5',
        text: 'text-blue-300'
      },
      {
        name: 'Firebase',
        icon: <FaFire />,
        accent: 'from-amber-400/20 to-orange-500/5',
        text: 'text-amber-300'
      },
      {
        name: 'Figma',
        icon: <FaFigma />,
        accent: 'from-violet-400/20 to-fuchsia-500/5',
        text: 'text-violet-300'
      },
      {
        name: 'Canva',
        icon: <FaPaintBrush />,
        accent: 'from-cyan-400/20 to-violet-500/5',
        text: 'text-cyan-300'
      },
      {
        name: 'Vercel',
        icon: <FaCloud />,
        accent: 'from-slate-200/[0.15] to-slate-500/5',
        text: 'text-slate-100'
      },
      {
        name: 'Netlify',
        icon: <FaGlobe />,
        accent: 'from-teal-400/20 to-cyan-500/5',
        text: 'text-teal-300'
      }
    ],

    'Additional Skills': [
      {
        name: 'Python',
        icon: <FaPython />,
        accent: 'from-blue-400/20 to-yellow-400/5',
        text: 'text-blue-300'
      },
      {
        name: 'Responsive Web Design',
        icon: <FaMobileAlt />,
        accent: 'from-cyan-400/20 to-blue-500/5',
        text: 'text-cyan-300'
      },
      {
        name: 'API Integration',
        icon: <FaDatabase />,
        accent: 'from-indigo-400/20 to-blue-500/5',
        text: 'text-indigo-300'
      },
      {
        name: 'Teamwork',
        icon: <FaUsers />,
        accent: 'from-emerald-400/20 to-cyan-500/5',
        text: 'text-emerald-300'
      },
      {
        name: 'Leadership',
        icon: <FaUsers />,
        accent: 'from-violet-400/20 to-purple-500/5',
        text: 'text-violet-300'
      },
      {
        name: 'Problem Solving',
        icon: <FaLightbulb />,
        accent: 'from-amber-400/20 to-orange-500/5',
        text: 'text-amber-300'
      }
    ]
  }

  return (
    <section
      id="skills"
      className="section-shell py-24 sm:py-28 px-4 sm:px-6 scroll-mt-24"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-[0.22em] uppercase text-cyan-300 bg-cyan-400/[0.07] border border-cyan-300/10 mb-4">
            Expertise
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-violet-400 bg-clip-text text-transparent">
              SKILLS & EXPERTISE
            </span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mt-4 text-balance">
            Technologies and tools I work with to build amazing digital experiences
          </p>
        </motion.div>

        <div className="space-y-8">
          {Object.entries(skillsByCategory).map(
            ([category, skills], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: categoryIndex * 0.08 }}
                className="glass-card rounded-[1.75rem] p-5 sm:p-7"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,0.8)]" />

                  <h3 className="text-lg sm:text-xl font-bold text-slate-100">
                    {category}
                  </h3>

                  <div className="h-px flex-1 bg-gradient-to-r from-slate-700/[0.08] to-transparent" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                  {skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{
                        duration: 0.4,
                        delay: categoryIndex * 0.08 + skillIndex * 0.045
                      }}
                      whileHover={{ y: -6 }}
                      className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-slate-950/30 p-4 sm:p-5 min-h-[132px] flex flex-col items-center justify-center text-center transition-colors hover:border-cyan-300/[0.15]"
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${skill.accent} opacity-55 group-hover:opacity-90 transition-opacity`}
                      />

                      <div
                        className={`relative z-10 text-3xl sm:text-4xl mb-3 ${skill.text} transition-transform duration-300 group-hover:scale-110`}
                      >
                        {skill.icon}
                      </div>

                      <h4 className="relative z-10 font-semibold text-xs sm:text-sm text-slate-300 group-hover:text-white transition-colors">
                        {skill.name}
                      </h4>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  )
}

export default Skills
