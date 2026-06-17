import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

export default function About() {
  return (
    <section id="about" className="relative z-10" style={{ padding: '100px 0' }}>
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          variants={fadeUp}
        >
          <h2 className="section-heading">About Me</h2>
          <p className="section-subtitle">Get to know who I am</p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          variants={fadeUp}
          className="glass-card p-7 sm:p-10 lg:p-12"
        >
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(0, 212, 255, 0.08)', border: '1px solid rgba(0, 212, 255, 0.15)' }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00d4ff" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div>
              <h3
                className="text-xl font-bold"
                style={{ color: '#e2e8f0', fontFamily: 'Outfit, sans-serif' }}
              >
                Who am I?
              </h3>
              <div
                className="w-14 h-[3px] rounded-full mt-1"
                style={{ background: 'linear-gradient(90deg, #00d4ff, #a855f7)' }}
              />
            </div>
          </div>

          {/* Bio text */}
          <p
            className="text-base sm:text-lg leading-relaxed sm:leading-loose"
            style={{ color: '#cbd5e1' }}
          >
            Siswa PPLG SMKN 21 Jakarta dengan fokus pada{' '}
            <span className="font-semibold" style={{ color: '#00d4ff' }}>
              Website Development
            </span>{' '}
            dan{' '}
            <span className="font-semibold" style={{ color: '#a855f7' }}>
              Cyber Security
            </span>
            . Memadukan keahlian teknis (coding &amp; analisis keamanan) dengan pengalaman
            manajerial tingkat tinggi sebagai{' '}
            <span className="font-semibold" style={{ color: '#22d3ee' }}>
              Wakil Ketua Umum Forum OSIS DKI Jakarta
            </span>
            . Saat ini mencari peluang Praktik Kerja Lapangan (PKL) untuk mengaplikasikan
            keahlian teknis dan berkontribusi langsung dalam tim IT profesional.
          </p>

          {/* Quick stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {[
              { value: '4+', label: 'Projects Built', color: '#00d4ff' },
              { value: '2nd', label: 'LKS CyberSec', color: '#a855f7' },
              { value: 'VP', label: 'Forum OSIS DKI', color: '#ec4899' },
              { value: '∞', label: 'Passion', color: '#22d3ee' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + i * 0.08 }}
                className="text-center p-5 sm:p-6 rounded-2xl"
                style={{
                  background: 'rgba(0, 212, 255, 0.04)',
                  border: '1px solid rgba(0, 212, 255, 0.08)',
                }}
              >
                <div
                  className="text-3xl sm:text-4xl font-extrabold mb-2"
                  style={{ color: stat.color, fontFamily: 'Outfit, sans-serif' }}
                >
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm" style={{ color: '#64748b' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
