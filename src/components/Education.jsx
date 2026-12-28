import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaCalendarAlt, FaGlobe, FaGraduationCap, FaMapMarkerAlt, FaSchool, FaUniversity } from 'react-icons/fa'

const Education = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 })

  const education = [
    {
      degree: 'BSc in Computer Science and Engineering',
      institution: 'BRAC UNIVERSITY',
      period: '2022–2026',
      location: 'Dhaka, Bangladesh',
      description: 'Final Year CSE Student at BRAC University | Passionate about Full-Stack Development & Scalable Systems',
      icon: <FaUniversity />,
      type: 'university'
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'CAMBRIAN COLLEGE',
      period: '2020–2022',
      location: 'Chattogram, Bangladesh',
      description: 'Group: Science | GPA: 5.00/5.00',
      icon: <FaSchool />,
      type: 'college'
    }
  ]

  const languages = [
    { name: 'Bengali', level: 'Native', levelClass: '100%' },
    { name: 'English', level: 'Professional Working Proficiency', levelClass: '80%' },
    { name: 'Chinese', level: 'Basic Knowledge', levelClass: '33%' }
  ]

  return (
    <section id="education" className="section-shell py-24 sm:py-28 px-4 sm:px-6 scroll-mt-24" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-[0.22em] uppercase text-blue-300 bg-blue-400/[0.07] border border-blue-300/10 mb-4">Background</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white via-blue-200 to-violet-400 bg-clip-text text-transparent">EDUCATION & LANGUAGES</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1.18fr_0.82fr] gap-7 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="glass-card rounded-[2rem] p-6 sm:p-8"
          >
            <h3 className="text-xl sm:text-2xl font-bold mb-7 text-white flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-blue-400/10 text-blue-300 flex items-center justify-center"><FaGraduationCap /></span>Academic Background</h3>

            <div className="relative space-y-4 before:absolute before:left-[21px] before:top-5 before:bottom-5 before:w-px before:bg-gradient-to-b before:from-cyan-400/[0.35] before:via-blue-400/20 before:to-transparent">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.12 + 0.15 }}
                  whileHover={{ x: 4 }}
                  className="relative pl-14"
                >
                  <div className={`absolute left-0 top-4 w-11 h-11 rounded-2xl border flex items-center justify-center z-10 ${edu.type === 'university' ? 'bg-blue-500/10 text-blue-300 border-blue-400/[0.15]' : 'bg-emerald-500/10 text-emerald-300 border-emerald-400/[0.15]'}`}>{edu.icon}</div>
                  <div className="rounded-2xl bg-slate-950/30 border border-white/[0.055] p-5 sm:p-6 hover:border-cyan-300/10 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <h4 className="font-black text-lg text-white">{edu.institution}</h4>
                        <p className="text-cyan-200 font-semibold mt-1">{edu.degree}</p>
                      </div>
                      <span className="inline-flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap"><FaCalendarAlt />{edu.period}</span>
                    </div>
                    <p className="text-slate-500 text-sm flex items-center gap-2 mb-3"><FaMapMarkerAlt size={12} />{edu.location}</p>
                    {edu.description && <p className="text-slate-400 text-sm leading-6">{edu.description}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="glass-card rounded-[2rem] p-6 sm:p-8"
          >
            <h3 className="text-xl sm:text-2xl font-bold mb-7 text-white flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-emerald-400/10 text-emerald-300 flex items-center justify-center"><FaGlobe /></span>Language Skills</h3>

            <div className="space-y-5">
              {languages.map((lang, index) => (
                <motion.div
                  key={lang.name}
                  initial={{ opacity: 0, y: 18 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: index * 0.1 + 0.2 }}
                  className="rounded-2xl bg-slate-950/30 border border-white/[0.055] p-5"
                >
                  <div className="flex justify-between gap-4 mb-3">
                    <h4 className="font-bold text-slate-100">{lang.name}</h4>
                    <span className="text-xs sm:text-sm text-slate-500 text-right">{lang.level}</span>
                  </div>
                  <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden p-[1px]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: lang.levelClass } : {}}
                      transition={{ duration: 1.2, delay: index * 0.12 + 0.35, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 rounded-full shadow-[0_0_18px_rgba(34,211,238,0.3)]"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Education
