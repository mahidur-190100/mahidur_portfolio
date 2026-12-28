import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaBars, FaTimes } from 'react-icons/fa'

const navItems = [
  { name: 'Home', id: 'hero' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Education', id: 'education' },
  { name: 'Leadership', id: 'extracurricular' },
  { name: 'Contact', id: 'contact' }
]

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) setActiveSection(visible[0].target.id)
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.05, 0.2, 0.45] }
    )

    navItems.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const headerHeight = 76
      const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - headerHeight
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 pt-3"
    >
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'bg-slate-950/[0.78] border border-slate-700/50 shadow-2xl shadow-slate-950/40 backdrop-blur-xl'
            : 'bg-slate-950/[0.35] border border-white/5 backdrop-blur-md'
        }`}
      >
        <div className="h-[64px] px-4 sm:px-6 flex justify-between items-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollToSection('hero')}
            className="group flex items-center gap-2 bg-transparent border-0 cursor-pointer"
            aria-label="Go to home section"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 p-[1px] shadow-lg shadow-cyan-500/[0.15]">
              <span className="w-full h-full rounded-[11px] bg-slate-950 flex items-center justify-center text-sm font-black text-white">M</span>
            </span>
            <span className="text-lg sm:text-xl font-black tracking-[0.14em] bg-gradient-to-r from-white via-cyan-200 to-violet-300 bg-clip-text text-transparent">
              MAHIDUR.
            </span>
          </motion.button>

          <nav className="hidden lg:flex items-center gap-1 rounded-2xl bg-white/[0.025] border border-white/[0.04] p-1">
            {navItems.map((item, index) => {
              const active = activeSection === item.id
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: index * 0.055 }}
                  className={`relative px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-nav"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/[0.15] to-violet-500/[0.15] border border-cyan-300/10"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </motion.button>
              )
            })}
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className="lg:hidden w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-200 hover:text-white"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden border-t border-white/[0.05]"
            >
              <div className="p-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left px-4 py-3 rounded-xl text-sm transition-all ${
                      activeSection === item.id
                        ? 'text-white bg-cyan-400/10 border border-cyan-300/10'
                        : 'text-slate-400 bg-white/[0.02] border border-transparent hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}

export default Header
