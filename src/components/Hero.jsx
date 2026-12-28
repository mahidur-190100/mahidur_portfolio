
import { motion } from 'framer-motion'
import {
  FaArrowRight,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaFilePdf
} from 'react-icons/fa'
import { TypeAnimation } from 'react-type-animation'
import { useInView } from 'react-intersection-observer'

const Hero = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section
      id="hero"
      className="section-shell min-h-screen flex items-center px-4 sm:px-6 pt-28 pb-20"
    >
      <div className="max-w-7xl w-full mx-auto" ref={ref}>
        <div className="grid lg:grid-cols-[0.92fr_1.08fr] gap-12 lg:gap-16 items-center">

          {/* Profile Section */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative max-w-[390px] mx-auto lg:mx-0">

              <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-cyan-500/[0.18] via-blue-500/[0.08] to-violet-500/[0.18] blur-3xl pulse-glow" />

              <div className="relative glass-card rounded-[2.25rem] p-3 sm:p-4 overflow-hidden">

                {/* Profile Image */}
                <div className="relative aspect-square rounded-[1.7rem] overflow-hidden bg-slate-900">
                  <img
                    src="https://i.ibb.co.com/WQNgNZ6/DSC02133.jpg"
                    alt="Mahidur Rahman"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.025]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/[0.55] via-transparent to-cyan-500/5" />
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 gap-2.5 mt-3">

                  <a
                    href="tel:+8801576480207"
                    className="group flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/[0.035] hover:bg-white/[0.065] border border-white/[0.05] transition-all"
                  >
                    <span className="w-9 h-9 rounded-xl bg-cyan-400/10 text-cyan-300 flex items-center justify-center">
                      <FaPhone size={14} />
                    </span>

                    <span className="text-sm text-slate-300 group-hover:text-white transition-colors">
                      +8801576480207
                    </span>
                  </a>

                  <a
                    href="mailto:mahidur952697@gmail.com"
                    className="group flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/[0.035] hover:bg-white/[0.065] border border-white/[0.05] transition-all"
                  >
                    <span className="w-9 h-9 rounded-xl bg-violet-400/10 text-violet-300 flex items-center justify-center">
                      <FaEnvelope size={14} />
                    </span>

                    <span className="text-sm text-slate-300 group-hover:text-white transition-colors break-all">
                      mahidur952697@gmail.com
                    </span>
                  </a>

                  <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/[0.035] border border-white/[0.05]">
                    <span className="w-9 h-9 rounded-xl bg-blue-400/10 text-blue-300 flex items-center justify-center">
                      <FaMapMarkerAlt size={14} />
                    </span>

                    <span className="text-sm text-slate-300">
                      Merul Badda, Dhaka
                    </span>
                  </div>

                </div>
              </div>
            </div>
          </motion.div>

          {/* Introduction Section */}
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.08 }}
            className="text-center lg:text-left"
          >

            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.28 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-cyan-400/[0.07] border border-cyan-300/10 text-cyan-200 text-sm font-medium mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-60" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-300" />
              </span>

              MERN Stack Developer • Frontend Developer • Computer Science Student
            </motion.div>

            {/* Name */}
            <h1 className="text-[clamp(3rem,8vw,6.7rem)] leading-[0.9] font-black tracking-[-0.055em] text-balance">
              <span className="block text-white">MAHIDUR</span>

              <span className="block mt-2 bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                RAHMAN
              </span>
            </h1>

            {/* Typing Animation */}
            <div className="mt-7 min-h-[42px] text-xl sm:text-2xl md:text-3xl font-semibold text-slate-300">
              <TypeAnimation
                sequence={[
                  'MERN Full Stack Developer',
                  2000,
                  'Frontend Developer',
                  2000,
                  'Canva Poster Designer ',
                  2000,
                  'Problem Solver',
                  2000
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="bg-gradient-to-r from-cyan-200 to-violet-300 bg-clip-text text-transparent"
              />
            </div>

            {/* Introduction */}
            <p className="mt-6 text-slate-400 text-base sm:text-lg leading-8 max-w-2xl mx-auto lg:mx-0 text-balance">
              Passionate full-stack developer with expertise in modern web technologies. Building efficient, scalable applications with clean code and best practices.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">

              {/* View My Work */}
              <motion.a
                href="#projects"
                whileHover={{ y: -3, scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-lg shadow-cyan-500/[0.15] hover:shadow-cyan-500/25 transition-shadow"
              >
                View My Work
                <FaArrowRight size={13} />
              </motion.a>

              {/* Contact Me */}
              <motion.a
                href="#contact"
                whileHover={{ y: -3, scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-2xl glass-card text-slate-200 font-semibold hover:text-white hover:border-cyan-300/20 transition-colors"
              >
                Contact Me
              </motion.a>

              {/* View Resume */}
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl glass-card text-cyan-300 font-semibold border border-cyan-300/20 hover:bg-cyan-400/10 hover:text-white transition-colors"
              >
                <FaFilePdf size={17} />
                View Resume
              </motion.a>

            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center justify-center lg:justify-start gap-3">

              <motion.a
                href="https://github.com/mahidur-190100"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.94 }}
                className="w-12 h-12 rounded-2xl glass-card flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-300/20 transition-colors"
              >
                <FaGithub size={20} />
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/mahidur-rahman-107417331/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.94 }}
                className="w-12 h-12 rounded-2xl glass-card flex items-center justify-center text-slate-400 hover:text-blue-300 hover:border-blue-300/20 transition-colors"
              >
                <FaLinkedin size={20} />
              </motion.a>

            </div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
