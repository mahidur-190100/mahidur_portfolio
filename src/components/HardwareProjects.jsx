
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaMicrochip, FaCode, FaCogs } from 'react-icons/fa'

const HardwareProjects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.08
  })

  const projects = [
    {
      title: 'GrainGuard',
      subtitle: 'Rice Storage Spoilage Early-Warning System',

      // ADD YOUR GRAINGUARD IMAGE HERE
      image: '/images/grainguard.jpg',

      description:
        'An Arduino-based rice storage monitoring and automatic ventilation system designed to track temperature, humidity, and gas trends to identify potential spoilage conditions.',

      features: [
        'Monitors temperature and humidity using environmental sensors.',
        'Uses MQ-135 gas readings to monitor changing air-quality trends.',
        'Controls a ventilation fan through a relay based on environmental conditions.',
        'Displays sensor readings and system status on an LCD.',
        'Stores monitoring data using a microSD card.'
      ],

      tags: [
        'Arduino Uno',
        'C/C++',
        'SHT21',
        'MQ-135',
        'I2C',
        'SPI',
        'Relay Module'
      ]
    },

    {
      title: 'Autonomous Road Hazard Detection Rover',
      subtitle: 'Sensor-Based Road Hazard Detection',

      // ADD YOUR ROVER IMAGE HERE
      image: '/images/rover.jpg',

      description:
        'An autonomous rover prototype designed to detect road hazards such as potholes, surface irregularities, and obstacles using multiple sensors.',

      features: [
        'Detects obstacles using ultrasonic sensors.',
        'Uses multiple sensors to identify road surface irregularities.',
        'Includes a gravity-fed hazard marker dispenser.',
        'Controls the marker dispenser using an SG90 servo motor.',
        'Integrated hardware testing and system verification.'
      ],

      tags: [
        'Arduino Uno',
        'C/C++',
        'HC-SR04',
        'MPU-9250',
        'IR Sensors',
        'SG90 Servo'
      ]
    }
  ]

  return (
    <section
      id="hardware-projects"
      className="section-shell py-24 sm:py-28 px-4 sm:px-6 scroll-mt-24"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-[0.22em] uppercase text-cyan-300 bg-cyan-400/[0.07] border border-cyan-300/10 mb-4">
            Embedded Systems
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-violet-400 bg-clip-text text-transparent">
              HARDWARE PROJECTS
            </span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mt-4">
            Exploring hardware, sensors, embedded systems, and real-world problem solving.
          </p>
        </motion.div>

        {/* Hardware Project Cards */}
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

                {/* Project Image */}
                <div className="relative overflow-hidden min-h-[260px] lg:min-h-full bg-slate-900">

                  <img
                    // IMAGE PATH: public/images/grainguard.jpg or public/images/rover.jpg
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950/70 via-slate-950/10 to-transparent" />

                  <div className="absolute top-5 left-5 w-11 h-11 rounded-2xl bg-slate-950/70 border border-white/10 backdrop-blur-lg flex items-center justify-center text-cyan-300">
                    <span className="text-sm font-black">
                      0{index + 1}
                    </span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">

                  <div className="flex items-center gap-2 text-cyan-300 text-sm font-semibold mb-3">
                    {index === 0 ? <FaMicrochip /> : <FaCogs />}
                    <span>{project.subtitle}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-4">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 leading-7 mb-6">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-white font-bold text-sm mb-3 flex items-center gap-2">
                      <FaCode className="text-cyan-300" />
                      Key Features
                    </h4>

                    <ul className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-start gap-3 text-sm text-slate-400 leading-6"
                        >
                          <span className="text-cyan-300 mt-1">▹</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-lg bg-cyan-400/[0.055] text-cyan-200 border border-cyan-300/10 text-xs font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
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

export default HardwareProjects
