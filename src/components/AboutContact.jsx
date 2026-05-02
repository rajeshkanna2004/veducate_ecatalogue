import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export default function AboutContact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setStatus('')
    try {
      const res = await fetch('http://localhost:3001/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
    setSending(false)
  }

  return (
    <section id="contact" ref={ref} className="relative section-padding overflow-hidden bg-dark-950">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(circle,rgba(59,130,246,0.04),transparent_60%)] pointer-events-none" />

      <div className="section-shell">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
            className="text-[13px] font-semibold tracking-[3px] uppercase text-accent-blue mb-5">Get In Touch</motion.div>
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[clamp(30px,4.5vw,52px)] font-[800] tracking-[-2px] leading-[1.05]">
            Let's Transform <br /><span className="text-gradient">Education Together</span>
          </motion.h2>
        </div>

        {/* Two columns */}
        <div className="contact-grid">
          {/* About */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }}>
            <div className="glass rounded-3xl p-9 lg:p-11 h-full">
              <h3 className="text-xl font-[800] tracking-tight mb-5">About Veducate</h3>
              <div className="space-y-3 text-[14px] text-white/40 leading-[1.9]">
                <p>Veducate is a next-generation learning and placement platform designed to bridge the gap between education and industry.</p>
                <p>By combining AI-powered learning, immersive engineering experiences, and career systems, we help institutions improve student outcomes and prepare them for real-world success.</p>
                <p>Our mission is to transform how students learn, explore, and transition into careers.</p>
              </div>
              <div className="h-px bg-white/[0.06] my-7" />

              {/* Contact details */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="1.5">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[11px] text-white/25">Email</div>
                    <a href="mailto:hr@veducateacademy.com" className="text-sm text-white/60 hover:text-accent-blue transition-colors">hr@veducateacademy.com</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="1.5">
                      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[11px] text-white/25">Website</div>
                    <a href="https://www.veducateacademy.com" target="_blank" rel="noopener noreferrer" className="text-sm text-white/60 hover:text-accent-purple transition-colors">www.veducateacademy.com</a>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <a href="#contact" className="btn-primary text-sm py-3 px-6">
                  Request Demo
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.4 }}>
            <div className="glass rounded-3xl p-9 lg:p-11 h-full">
              <h3 className="text-xl font-[800] tracking-tight mb-2">Send a Message</h3>
              <p className="text-sm text-white/30 mb-7">We'd love to hear from you.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-[11px] font-medium text-white/35 mb-1.5 tracking-wide uppercase">Name</label>
                  <input id="contact-name" type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm placeholder:text-white/15 focus:outline-none focus:border-accent-blue/40 focus:bg-white/[0.05] transition-all duration-300" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-[11px] font-medium text-white/35 mb-1.5 tracking-wide uppercase">Email</label>
                  <input id="contact-email" type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="you@institution.edu"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm placeholder:text-white/15 focus:outline-none focus:border-accent-blue/40 focus:bg-white/[0.05] transition-all duration-300" />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-[11px] font-medium text-white/35 mb-1.5 tracking-wide uppercase">Message</label>
                  <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} required rows={4} placeholder="Tell us about your institution..."
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm placeholder:text-white/15 focus:outline-none focus:border-accent-blue/40 focus:bg-white/[0.05] transition-all duration-300 resize-none" />
                </div>
                <button type="submit" disabled={sending} className="btn-primary w-full justify-center text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                  {sending ? 'Sending...' : 'Send Message'}
                  {!sending && <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>}
                </button>
                {status === 'success' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-accent-green text-sm bg-accent-green/10 border border-accent-green/20 rounded-xl px-4 py-3">
                    ✓ Message sent! We'll be in touch.
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-accent-rose text-sm bg-accent-rose/10 border border-accent-rose/20 rounded-xl px-4 py-3">
                    Something went wrong. Please email us directly.
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
