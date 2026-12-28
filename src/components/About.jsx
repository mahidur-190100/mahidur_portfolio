import { motion } from 'framer-motion'

const About = () => {
  return (
    <section id="about" className="section-shell py-24 sm:py-28 px-4 sm:px-6 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-[0.22em] uppercase text-cyan-300 bg-cyan-400/[0.07] border border-cyan-300/10 mb-4">About</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent">About Me</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-4">
            MERN Stack Developer • Frontend Developer • Computer Science Student
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75 }}
          viewport={{ once: true, amount: 0.15 }}
          className="glass-card rounded-[2rem] overflow-hidden"
        >
          <div className="px-4 sm:px-6 py-4 border-b border-white/[0.06] flex items-center justify-between bg-slate-950/30">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400/90" />
              <span className="w-3 h-3 rounded-full bg-amber-300/90" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/90" />
            </div>
            <div className="text-xs sm:text-sm text-slate-500 font-mono truncate px-3">about_mahidur.js — terminal</div>
            <div className="w-[52px]" />
          </div>

          <div className="p-5 sm:p-8 md:p-10">
            <div className="font-mono text-xs sm:text-sm md:text-[15px] leading-7 overflow-x-auto">
              <div className="mb-5">
                <span className="text-emerald-400">mahidur@portfolio</span><span className="text-cyan-400">:</span><span className="text-blue-400">~</span><span className="text-slate-400">$ </span><span className="text-white">cat about_me.txt</span>
              </div>

              <div className="ml-3 sm:ml-7 mb-7 pl-4 sm:pl-6 border-l border-cyan-400/[0.15]">
                <div className="flex flex-wrap items-center gap-x-2 mb-3">
                  <span className="text-cyan-400">{'//'}</span>
                  <span className="text-cyan-200 font-semibold">MERN full-stack developer</span>
                  <span className="text-slate-600">,</span>
                  <span className="text-cyan-200 font-semibold">Frontend developer</span>
                  <span className="text-slate-500">and</span>
                  <span className="text-blue-300">Computer Science student</span>
                  <span className="text-slate-500">at BRAC University</span>
                </div>
                <div className="text-slate-300 text-sm sm:text-base">
                  I build modern web applications using <span className="text-cyan-300">React</span>, <span className="text-emerald-400">Node.js</span>, <span className="text-amber-300">Express</span>, and <span className="text-green-400">MongoDB</span>.
                </div>
              </div>

              <div className="mb-5">
                <span className="text-emerald-400">mahidur@portfolio</span><span className="text-cyan-400">:</span><span className="text-blue-400">~</span><span className="text-slate-400">$ </span><span className="text-white">npm run skills</span>
              </div>

              <div className="ml-3 sm:ml-7 mb-7 pl-4 sm:pl-6 border-l border-violet-400/[0.15]">
                <div className="flex items-center gap-2 mb-3"><span className="text-cyan-400">{'//'}</span><span className="text-cyan-200 font-semibold">Specialization:</span></div>
                <div className="text-slate-300 text-sm sm:text-base">Creating responsive interfaces and scalable backend systems with <span className="text-green-400">MongoDB</span> database integration.</div>
              </div>

              <div className="mb-5">
                <span className="text-emerald-400">mahidur@portfolio</span><span className="text-cyan-400">:</span><span className="text-blue-400">~</span><span className="text-slate-400">$ </span><span className="text-white">git status --opportunities</span>
              </div>

              <div className="ml-3 sm:ml-7 mb-8 pl-4 sm:pl-6 border-l border-emerald-400/[0.15]">
                <div className="flex items-center gap-2 mb-3"><span className="text-cyan-400">{'//'}</span><span className="text-cyan-200 font-semibold">Current Status:</span></div>
                <div className="text-slate-300 text-sm sm:text-base">Seeking opportunities to apply my skills in dynamic development environments.</div>
              </div>

              <div className="flex items-center">
                <span className="text-emerald-400">mahidur@portfolio</span><span className="text-cyan-400">:</span><span className="text-blue-400">~</span><span className="text-slate-400">$ </span><span className="text-white ml-1">_</span><span className="w-2 h-5 bg-cyan-300/90 ml-1 animate-pulse" />
              </div>
            </div>
          </div>

          <div className="px-4 sm:px-6 py-3 border-t border-white/[0.06] text-[10px] sm:text-xs text-slate-500 font-mono flex justify-between gap-4 bg-slate-950/25">
            <div className="flex items-center gap-3"><span className="text-emerald-400">main</span><span className="hidden sm:inline text-amber-300">●</span><span>UTF-8</span></div>
            <div className="flex items-center gap-3"><span>Ln 24, Col 15</span><span className="hidden sm:inline">JavaScript</span><span>100%</span></div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
