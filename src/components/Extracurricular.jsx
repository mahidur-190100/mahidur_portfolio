import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaChartLine, FaLaptopCode } from 'react-icons/fa'

const Extracurricular = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 })

  const activities = [
    {
      title: 'Director, IT Department',
      organization: 'BRAC University Response Team',
      period: '2023 - Present',
      description: 'Leading IT infrastructure development, managing technical operations, and implementing digital solutions for campus initiatives.',
      icon: <FaLaptopCode />,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Senior Executive, Finance Department',
      organization: 'BRAC University Compute Club',
      period: '2024 - 2025',
      description: 'Managed club finances, budget planning, and financial reporting for technical events and workshops.',
      icon: <FaChartLine />,
      color: 'from-purple-500 to-pink-500'
    }
  ]

  const skills = ['Team Leadership', 'Project Management', 'Strategic Planning', 'Communication', 'Problem Solving', 'Event Organization']

  return (
    <section id="extracurricular" className="section-shell py-24 sm:py-28 px-4 sm:px-6 scroll-mt-24" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-[0.22em] uppercase text-violet-300 bg-violet-400/[0.07] border border-violet-300/10 mb-4">Experience</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight"><span className="bg-gradient-to-r from-white via-violet-200 to-pink-400 bg-clip-text text-transparent">LEADERSHIP & ACTIVITIES</span></h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mt-4">Beyond academics: Leadership roles and organizational experience</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-7">
          {activities.map((activity, index) => (
            <motion.article
              key={activity.title}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.58, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className="group glass-card rounded-[1.75rem] p-6 sm:p-7 relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${activity.color} opacity-[0.055] blur-3xl group-hover:opacity-[0.09] transition-opacity`} />
              <div className="relative z-10 flex items-start gap-4 mb-5">
                <div className={`w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br ${activity.color} p-[1px] shadow-lg shadow-slate-950/20`}>
                  <div className="w-full h-full rounded-[15px] bg-slate-950/[0.85] flex items-center justify-center text-xl text-white">{activity.icon}</div>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-white">{activity.title}</h3>
                  <p className="text-cyan-200 font-semibold text-sm mt-1">{activity.organization}</p>
                  <p className="text-slate-500 text-xs mt-1.5">{activity.period}</p>
                </div>
              </div>
              <p className="relative z-10 text-slate-400 leading-7 text-sm sm:text-base">{activity.description}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.65, delay: 0.22 }}
          className="glass-card rounded-[1.75rem] p-6 sm:p-8"
        >
          <h3 className="text-xl sm:text-2xl font-black text-center mb-6 bg-gradient-to-r from-emerald-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">Skills Developed</h3>
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.32, delay: index * 0.06 + 0.32 }}
                whileHover={{ y: -3 }}
                className="px-4 sm:px-5 py-2.5 rounded-xl bg-white/[0.035] border border-white/[0.06] text-slate-300 text-sm hover:text-white hover:border-cyan-300/[0.15] hover:bg-cyan-400/[0.05] transition-all"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Extracurricular
