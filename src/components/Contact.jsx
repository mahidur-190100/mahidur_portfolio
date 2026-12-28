
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import {
  FaCheck,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhone
} from 'react-icons/fa'

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Send message through Netlify Function
  const sendToDiscord = async (data) => {
    try {
      const response = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Message sending failed')
      }

      return true
    } catch (error) {
      console.error('Contact form error:', error)
      return false
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    const success = await sendToDiscord(formData)

    if (success) {
      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setSubmitted(false), 5000)
    } else {
      alert('Message could not be sent. Please try again later.')
    }

    setIsLoading(false)
  }

  const contactItems = [
    {
      label: 'Phone',
      value: '+880 1576-480207',
      href: 'tel:+8801576480207',
      icon: <FaPhone />,
      tone: 'cyan'
    },
    {
      label: 'Email',
      value: 'mahidur952697@gmail.com',
      href: 'mailto:mahidur952697@gmail.com',
      icon: <FaEnvelope />,
      tone: 'emerald'
    },
    {
      label: 'Location',
      value: 'Merul Badda, Dhaka, Bangladesh',
      icon: <FaMapMarkerAlt />,
      tone: 'violet'
    }
  ]

  const toneClasses = {
    cyan: 'bg-cyan-400/10 text-cyan-300 border-cyan-300/10',
    emerald: 'bg-emerald-400/10 text-emerald-300 border-emerald-300/10',
    violet: 'bg-violet-400/10 text-violet-300 border-violet-300/10'
  }

  return (
    <section id="contact" className="section-shell py-24 sm:py-28 px-4 sm:px-6 scroll-mt-24" ref={ref}>
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-[0.22em] uppercase text-cyan-300 bg-cyan-400/[0.07] border border-cyan-300/10 mb-4">
            Contact
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-violet-400 bg-clip-text text-transparent">
              GET IN TOUCH
            </span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mt-4">
            Let's collaborate on your next project or discuss opportunities
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[0.82fr_1.18fr] gap-7 items-stretch">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="glass-card rounded-[2rem] p-6 sm:p-8 flex flex-col"
          >
            <div className="mb-7">
              <h3 className="text-2xl font-black text-white">Contact Information</h3>
              <div className="w-14 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 mt-3" />
            </div>

            <div className="space-y-3">
              {contactItems.map((item) => {
                const content = (
                  <>
                    <span className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${toneClasses[item.tone]}`}>
                      {item.icon}
                    </span>

                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-[0.14em] text-slate-500 font-bold mb-1">
                        {item.label}
                      </span>
                      <span className="block text-sm sm:text-base text-slate-300 group-hover:text-white transition-colors break-words">
                        {item.value}
                      </span>
                    </span>
                  </>
                )

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group flex items-center gap-4 p-4 rounded-2xl bg-white/[0.025] border border-white/[0.055] hover:bg-white/[0.045] hover:border-cyan-300/10 transition-all"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className="group flex items-center gap-4 p-4 rounded-2xl bg-white/[0.025] border border-white/[0.055]"
                  >
                    {content}
                  </div>
                )
              })}
            </div>

            <div className="mt-auto pt-9">
              <h3 className="text-sm uppercase tracking-[0.16em] font-bold text-slate-500 mb-4">
                Connect with me
              </h3>

              <div className="flex gap-3">
                <motion.a
                  href="https://github.com/mahidur-190100"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-2xl bg-white/[0.035] border border-white/[0.06] flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-300/[0.15] transition-colors"
                >
                  <FaGithub size={20} />
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/in/mahidur-rahman-107417331/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-2xl bg-white/[0.035] border border-white/[0.06] flex items-center justify-center text-slate-400 hover:text-blue-300 hover:border-blue-300/[0.15] transition-colors"
                >
                  <FaLinkedin size={20} />
                </motion.a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="glass-card rounded-[2rem] p-6 sm:p-8"
          >
            <div className="mb-7">
              <h3 className="text-2xl font-black text-white">Send Message</h3>
              <div className="w-14 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 mt-3" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2 text-slate-300">
                    Name *
                  </label>

                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3.5 bg-slate-950/[0.45] border border-white/[0.07] rounded-2xl focus:outline-none focus:border-cyan-400/[0.45] focus:ring-4 focus:ring-cyan-400/[0.05] transition-all text-slate-100 placeholder-slate-600"
                    placeholder="Your name"
                    required
                    disabled={isLoading}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2 text-slate-300">
                    Email *
                  </label>

                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3.5 bg-slate-950/[0.45] border border-white/[0.07] rounded-2xl focus:outline-none focus:border-cyan-400/[0.45] focus:ring-4 focus:ring-cyan-400/[0.05] transition-all text-slate-100 placeholder-slate-600"
                    placeholder="your.email@example.com"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2 text-slate-300">
                  Message *
                </label>

                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows="6"
                  className="w-full px-4 py-3.5 bg-slate-950/[0.45] border border-white/[0.07] rounded-2xl focus:outline-none focus:border-cyan-400/[0.45] focus:ring-4 focus:ring-cyan-400/[0.05] transition-all text-slate-100 placeholder-slate-600 resize-none"
                  placeholder="Your message here..."
                  required
                  disabled={isLoading}
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                disabled={isLoading}
                className={`w-full py-4 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 rounded-2xl font-bold text-base sm:text-lg flex items-center justify-center gap-3 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isLoading ? (
                  <>
                    <span className="animate-spin rounded-full h-5 w-5 border-2 border-white/25 border-b-white" />
                    Sending...
                  </>
                ) : submitted ? (
                  <>
                    <FaCheck /> Message Sent!
                  </>
                ) : (
                  <>
                    <FaPaperPlane /> Send Message
                  </>
                )}
              </motion.button>

            </form>
          </motion.div>
        </div>

        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="fixed bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-[390px] z-[60] glass-card rounded-2xl p-5 border-emerald-400/[0.15]"
          >
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 shrink-0 rounded-xl bg-emerald-400/10 text-emerald-300 flex items-center justify-center">
                <FaCheck />
              </span>

              <div>
                <h4 className="font-bold text-white mb-1">Thank You!</h4>
                <p className="text-slate-400 text-sm">
                  I have received your message. I'll reply to you soon.
                </p>
              </div>
            </div>
          </motion.div>
        )}

      </div>
    </section>
  )
}

export default Contact
