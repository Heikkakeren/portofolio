import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

const skillCategories = [
  {
    title: 'Web Development',
    color: '#00d4ff',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    skills: ['Next.js', 'Laravel', 'PHP', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Cyber Security',
    color: '#a855f7',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    skills: ['Linux OS', 'Vulnerability Assessment (VA)', 'Penetration Testing'],
  },
  {
    title: 'Database & Tools',
    color: '#22d3ee',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    skills: ['MySQL', 'Git/GitHub'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="relative z-10" style={{ padding: '100px 0' }}>
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          variants={fadeUp}
        >
          <h2 className="section-heading">Skills</h2>
          <p className="section-subtitle">Technologies & tools I work with</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {skillCategories.map((cat, catIndex) => (
            <motion.div
              key={cat.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              variants={fadeUp}
              className="glass-card p-6 sm:p-8"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{
                    background: `${cat.color}12`,
                    border: `1px solid ${cat.color}25`,
                    color: cat.color,
                  }}
                >
                  {cat.icon}
                </div>
                <h3
                  className="text-sm sm:text-base font-bold uppercase tracking-wider"
                  style={{ color: cat.color, fontFamily: 'Outfit, sans-serif' }}
                >
                  {cat.title}
                </h3>
              </div>

              {/* Skill badges */}
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + catIndex * 0.08 + i * 0.04 }}
                    className="skill-badge"
                  >
                    <span className="dot" style={{ background: cat.color }} />
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
