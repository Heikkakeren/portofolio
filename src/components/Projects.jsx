import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

const projects = [
  {
    title: 'E-Ticket Penerbangan',
    tech: ['Next.js'],
    description:
      'UI interaktif reservasi tiket, alur pemesanan, dan pencarian jadwal dinamis.',
    detail:
      'Merancang UI interaktif, alur pemesanan (booking flow) yang kompleks dari pemilihan rute, tanggal, hingga kalkulasi harga. Menggunakan dynamic routing dan state management untuk pencarian jadwal yang responsif.',
    color: '#00d4ff',
    icon: '✈️',
  },
  {
    title: 'Sistem Apotek',
    tech: ['Laravel', 'MySQL'],
    description:
      'Sistem transaksi penjualan obat dan manajemen inventaris digital.',
    detail:
      'Sistem transaksi penjualan obat dan manajemen inventaris digital. Termasuk fitur pencatatan stok, kategori obat, dan riwayat transaksi harian yang terintegrasi dengan database relational MySQL.',
    color: '#a855f7',
    icon: '💊',
  },
  {
    title: 'Laundry Management System',
    tech: ['Laravel', 'MySQL'],
    description:
      'Aplikasi manajemen operasional, pencatatan pesanan, dan status pengerjaan.',
    detail:
      'Aplikasi manajemen operasional laundry. Meliputi pencatatan pesanan, transaksi pelanggan, dan pemantauan status pengerjaan secara real-time.',
    color: '#ec4899',
    icon: '🧺',
  },
  {
    title: 'Gamestore & E-Commerce Laptop',
    tech: ['Laravel'],
    description:
      'Platform toko online lengkap dengan fitur keranjang belanja dan autentikasi admin.',
    detail:
      'Platform toko online lengkap. Fitur mencakup katalog produk, manajemen inventaris, simulasi keranjang belanja (shopping cart), dan autentikasi admin/user.',
    color: '#22d3ee',
    icon: '🎮',
  },
]

/* ──────────────────────────────────────────────
   Project Detail Modal
   ────────────────────────────────────────────── */
function ProjectModal({ project, onClose }) {
  if (!project) return null

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background: 'rgba(2, 4, 12, 0.75)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      />

      {/* Modal card */}
      <motion.div
        className="relative w-full max-w-lg rounded-3xl overflow-hidden"
        style={{
          background: 'rgba(15, 23, 60, 0.65)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: `1px solid ${project.color}30`,
          boxShadow: `0 0 40px ${project.color}15, 0 25px 50px rgba(0,0,0,0.4)`,
        }}
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top glow line */}
        <div
          className="absolute top-0 left-0 right-0 h-[3px]"
          style={{
            background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
          }}
        />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-xl flex items-center justify-center border-none cursor-pointer transition-all duration-200 hover:scale-110 z-10"
          style={{
            background: 'rgba(255,255,255,0.06)',
            color: '#94a3b8',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
          aria-label="Close modal"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Content */}
        <div className="p-7 sm:p-9">
          {/* Icon + title */}
          <div className="flex items-center gap-4 mb-6">
            <div
              className="text-3xl w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{
                background: `${project.color}12`,
                border: `1px solid ${project.color}25`,
              }}
            >
              {project.icon}
            </div>
            <div>
              <h3
                className="text-xl sm:text-2xl font-bold"
                style={{ color: '#e2e8f0', fontFamily: 'Outfit, sans-serif' }}
              >
                {project.title}
              </h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs sm:text-sm px-3 py-1 rounded-lg font-medium"
                    style={{
                      background: `${project.color}15`,
                      color: project.color,
                      border: `1px solid ${project.color}30`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div
            className="w-full h-px my-5"
            style={{ background: `linear-gradient(90deg, transparent, ${project.color}30, transparent)` }}
          />

          {/* Detail label */}
          <div className="flex items-center gap-2 mb-3">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={project.color} strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            <span className="text-sm font-semibold uppercase tracking-wider" style={{ color: project.color }}>
              Detail Project
            </span>
          </div>

          {/* Detail text */}
          <p
            className="text-base sm:text-lg leading-relaxed sm:leading-loose"
            style={{ color: '#cbd5e1' }}
          >
            {project.detail}
          </p>

          {/* Bottom status */}
          <div
            className="flex items-center gap-2 mt-7 pt-5 text-sm font-medium"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)', color: project.color }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            Project Completed
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ──────────────────────────────────────────────
   Projects Section
   ────────────────────────────────────────────── */
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="relative z-10" style={{ padding: '100px 0' }}>
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          variants={fadeUp}
        >
          <h2 className="section-heading">Projects</h2>
          <p className="section-subtitle">Things I&apos;ve built and shipped</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              variants={fadeUp}
              className="glass-card p-6 sm:p-8 group relative overflow-hidden cursor-pointer"
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelectedProject(project)
                }
              }}
            >
              {/* Top glow line */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
                }}
              />

              {/* Icon & Title */}
              <div className="flex items-start gap-4 mb-5">
                <div
                  className="text-2xl sm:text-3xl w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${project.color}10`,
                    border: `1px solid ${project.color}20`,
                  }}
                >
                  {project.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3
                    className="text-lg sm:text-xl font-bold mb-2"
                    style={{ color: '#e2e8f0', fontFamily: 'Outfit, sans-serif' }}
                  >
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs sm:text-sm px-3 py-1 rounded-lg font-medium"
                        style={{
                          background: `${project.color}12`,
                          color: project.color,
                          border: `1px solid ${project.color}25`,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#94a3b8' }}>
                {project.description}
              </p>

              {/* Bottom — click hint */}
              <div className="mt-6 pt-5 flex items-center justify-between" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="flex items-center gap-2 text-sm font-medium" style={{ color: project.color }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  Completed
                </div>
                <span
                  className="text-xs font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ color: '#64748b' }}
                >
                  View Details
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
