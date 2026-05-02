import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function DualAudience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative section-padding overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(139,92,246,0.08),transparent_60%)] pointer-events-none" />

      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[13px] font-semibold tracking-[3px] uppercase text-accent-purple mb-5"
          >
            Built For You
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[clamp(32px,4.5vw,56px)] font-[800] tracking-[-2px] leading-[1.05]"
          >
            Two Audiences.
            <br />
            <span className="text-gradient">One Platform.</span>
          </motion.h2>
        </div>

        {/* Split Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Card 1 — Institutions */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative rounded-3xl overflow-hidden p-10 lg:p-12 glass group hover:border-accent-blue/20 transition-all duration-500"
          >
            {/* Glow */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(59,130,246,0.1),transparent_60%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center mb-6">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="1.5">
                  <path d="M3 21h18M3 7v1a3 3 0 006 0V7m0 1a3 3 0 006 0V7m0 1a3 3 0 006 0V7H3l2-4h14l2 4M4 21V10.9M20 21V10.9" />
                </svg>
              </div>
              <h3 className="text-[28px] lg:text-[32px] font-[800] tracking-[-1px] leading-[1.1] mb-4">
                Improve Placements
                <br />
                <span className="text-white/50">for Your Institution</span>
              </h3>
              <p className="text-base text-white/40 leading-[1.8] mb-8">
                Deploy Veducate across your campus to dramatically improve student outcomes,
                increase placement rates, and elevate your institution's reputation.
              </p>
              <ul className="space-y-3 mb-8">
                {['Zero infrastructure investment', 'Full deployment support', 'Measurable ROI from semester one', 'White-label options available'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white/50">
                    <span className="w-5 h-5 rounded-full bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-accent-blue text-xs">✓</span>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn-primary text-sm py-3 px-6">
                <span>Partner with Us</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Card 2 — EdTech */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative rounded-3xl overflow-hidden p-10 lg:p-12 glass group hover:border-accent-purple/20 transition-all duration-500"
          >
            {/* Glow */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(139,92,246,0.1),transparent_60%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center mb-6">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3 className="text-[28px] lg:text-[32px] font-[800] tracking-[-1px] leading-[1.1] mb-4">
                Launch Your EdTech
                <br />
                <span className="text-white/50">Platform Instantly</span>
              </h3>
              <p className="text-base text-white/40 leading-[1.8] mb-8">
                Use our white-label platform to launch your own branded learning and
                placement solution. Skip the years of development and go to market faster.
              </p>
              <ul className="space-y-3 mb-8">
                {['Fully brandable platform', 'Custom domain & branding', 'Revenue sharing model', 'Technical support included'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white/50">
                    <span className="w-5 h-5 rounded-full bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-accent-purple text-xs">✓</span>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn-ghost text-sm py-3 px-6 border-accent-purple/20 text-accent-purple hover:bg-accent-purple/10 hover:border-accent-purple/40">
                <span>Explore White-Label</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
