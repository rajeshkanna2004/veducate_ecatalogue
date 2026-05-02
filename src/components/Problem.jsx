import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Problem() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const cards = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 15s1.5-2 4-2 4 2 4 2" />
          <line x1="9" y1="9" x2="9.01" y2="9" />
          <line x1="15" y1="9" x2="15.01" y2="9" />
        </svg>
      ),
      stat: '67%',
      title: 'Not Employable',
      desc: 'of engineering graduates lack the skills needed for any industry role',
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      ),
      stat: '80%',
      title: 'Theory-Only Learning',
      desc: 'of curriculum is disconnected from real-world engineering practice',
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
      stat: '₹2L+',
      title: 'Wasted Per Student',
      desc: 'when graduates can\'t find placement and institutions lose credibility',
    },
  ]

  return (
    <section id="problem" ref={ref} className="relative section-padding overflow-hidden">
      {/* Subtle top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-[1200px] mx-auto px-6 text-center">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-[13px] font-semibold tracking-[3px] uppercase text-accent-blue mb-5"
        >
          The Problem
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[clamp(32px,5vw,60px)] font-[800] tracking-[-2px] leading-[1.05] mb-6"
        >
          Traditional Learning
          <br />
          <span className="text-gradient">Isn't Enough</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-[clamp(16px,1.6vw,19px)] text-white/40 max-w-[600px] mx-auto mb-16 leading-[1.8]"
        >
          Every year, 1.5 million engineers graduate in India. But the majority leave
          college without the skills industry demands.
        </motion.p>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.15 }}
              className="glass rounded-2xl p-10 text-center transition-all duration-500 hover:border-accent-blue/20 hover:bg-accent-blue/[0.03] hover:-translate-y-1 group"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent-rose/10 text-accent-rose mb-5 group-hover:scale-110 transition-transform duration-500">
                {card.icon}
              </div>
              <div className="text-[52px] font-[800] tracking-[-2px] mb-2 bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
                {card.stat}
              </div>
              <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
              <p className="text-sm text-white/35 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
