import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

const contacts = [
  {
    label: 'Email',
    value: 'radzaadi@gmail.com',
    href: 'mailto:radzaadi@gmail.com',
    color: '#00d4ff',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: '0881-0254-68121',
    href: 'tel:088102546812',
    color: '#a855f7',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: 'github.com/Heikkakeren',
    href: 'https://github.com/Heikkakeren',
    color: '#22d3ee',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer id="footer" className="relative z-10" style={{ padding: '100px 0 60px' }}>
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          variants={fadeUp}
        >
          <h2 className="section-heading">Get In Touch</h2>
          <p className="section-subtitle">Feel free to reach out anytime</p>
        </motion.div>

        {/* Contact cards — centered row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          variants={fadeUp}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: '16px',
            maxWidth: '720px',
            marginLeft: 'auto',
            marginRight: 'auto',
            marginBottom: '64px',
          }}
          className="sm-grid-3"
        >
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.label === 'GitHub' ? '_blank' : undefined}
              rel={contact.label === 'GitHub' ? 'noopener noreferrer' : undefined}
              className="glass-card"
              id={`contact-${contact.label.toLowerCase()}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '32px 24px',
                gap: '16px',
                textDecoration: 'none',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: `${contact.color}10`,
                  border: `1px solid ${contact.color}20`,
                  color: contact.color,
                  transition: 'transform 0.3s ease',
                }}
              >
                {contact.icon}
              </div>
              <div>
                <div
                  style={{
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    marginBottom: '6px',
                    fontWeight: 600,
                    color: '#64748b',
                  }}
                >
                  {contact.label}
                </div>
                <div
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    color: '#cbd5e1',
                    wordBreak: 'break-all',
                  }}
                >
                  {contact.value}
                </div>
              </div>
            </a>
          ))}
        </motion.div>

        {/* Divider */}
        <div
          style={{
            width: '100%',
            height: '1px',
            marginBottom: '32px',
            background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.15), transparent)',
          }}
        />

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{ textAlign: 'center' }}
        >
          <p style={{ fontSize: '0.95rem', color: '#475569' }}>
            &copy; {new Date().getFullYear()}{' '}
            <span className="gradient-text" style={{ fontWeight: 600 }}>Magfi Adi Radza Putra</span>
            . All rights reserved.
          </p>
          <p style={{ fontSize: '0.8rem', marginTop: '8px', color: '#334155' }}>
            Built with React, Three.js &amp; Framer Motion
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
