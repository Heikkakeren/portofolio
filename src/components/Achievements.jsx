import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

const achievements = [
  {
    title: 'Juara 2 LKS Cyber Security',
    subtitle: 'Tingkat Wilayah II Jakarta Pusat',
    date: 'Mei 2026',
    color: '#00d4ff',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
      </svg>
    ),
  },
  {
    title: 'Wakil Ketua Umum',
    subtitle: 'Forum OSIS Tingkat Provinsi DKI Jakarta',
    date: '',
    color: '#a855f7',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Top 5 Suara Batavia Muda',
    subtitle: 'FOS Gathering DKI Jakarta',
    date: '',
    color: '#ec4899',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    title: 'Bendahara II OSIS',
    subtitle: 'SMKN 21 Jakarta',
    date: '',
    color: '#22d3ee',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
]

const certificates = [
  {
    src: 'cert-1.jpg',
    alt: 'Certificate LKS Cyber Security',
    label: 'LKS Cyber Security — Juara 2',
    color: '#00d4ff',
  },
  {
    src: 'cert-2.jpg',
    alt: 'Certificate FOS Gathering',
    label: 'FOS Gathering DKI Jakarta',
    color: '#a855f7',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="relative z-10" style={{ padding: '100px 0' }}>
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          variants={fadeUp}
        >
          <h2 className="section-heading">Achievements & Organization</h2>
          <p className="section-subtitle">Milestones and leadership roles</p>
        </motion.div>

        {/* ── Timeline ── */}
        <div className="max-w-2xl mx-auto relative pl-12 sm:pl-14">
          <div className="timeline-line" />

          {achievements.map((item, index) => (
            <motion.div
              key={item.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              variants={fadeUp}
              className="relative mb-6 last:mb-0"
            >
              <div className="timeline-dot" style={{ borderColor: item.color, boxShadow: `0 0 12px ${item.color}50` }} />

              <div className="glass-card p-5 sm:p-7">
                <div className="flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${item.color}10`,
                      border: `1px solid ${item.color}20`,
                      color: item.color,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className="text-base sm:text-lg font-bold"
                      style={{ color: '#e2e8f0', fontFamily: 'Outfit, sans-serif' }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base mt-1" style={{ color: '#94a3b8' }}>
                      {item.subtitle}
                    </p>
                    {item.date && (
                      <span
                        className="inline-block text-xs sm:text-sm mt-3 px-3 py-1 rounded-lg font-medium"
                        style={{
                          background: `${item.color}12`,
                          color: item.color,
                          border: `1px solid ${item.color}25`,
                        }}
                      >
                        {item.date}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Certificate Gallery ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.15 }}
          variants={fadeUp}
          className="mt-20 max-w-3xl mx-auto"
        >
          {/* Section sub-header */}
          <div className="flex items-center gap-3 mb-8 justify-center">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(0, 212, 255, 0.08)', border: '1px solid rgba(0, 212, 255, 0.15)' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00d4ff" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
            <h3
              className="text-lg sm:text-xl font-bold"
              style={{ color: '#e2e8f0', fontFamily: 'Outfit, sans-serif' }}
            >
              Certificates
            </h3>
          </div>

          {/* Certificate grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {certificates.map((cert, i) => (
              <motion.div
                key={cert.alt}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.12 }}
                className="group glass-card overflow-hidden"
                style={{ padding: 0 }}
              >
                {/* Image container */}
                <div className="relative overflow-hidden rounded-t-[20px] sm:rounded-t-[20px]">
                  <img
                    src={`${import.meta.env.BASE_URL}${cert.src}`}
                    alt={cert.alt}
                    className="w-full aspect-[4/3] object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-110"
                    loading="lazy"
                    style={{
                      display: 'block',
                    }}
                  />
                  {/* Hover glow overlay */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `linear-gradient(180deg, transparent 40%, ${cert.color}15 100%)`,
                      boxShadow: `inset 0 -2px 30px ${cert.color}20`,
                    }}
                  />
                </div>

                {/* Label */}
                <div className="p-4 sm:p-5 flex items-center gap-3">
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ background: cert.color, boxShadow: `0 0 8px ${cert.color}60` }}
                  />
                  <span className="text-sm sm:text-base font-medium" style={{ color: '#cbd5e1' }}>
                    {cert.label}
                  </span>
                </div>

                {/* Bottom glow line on hover */}
                <div
                  className="h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)`,
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
