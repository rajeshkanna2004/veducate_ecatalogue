import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function useCounter(target, duration = 2200, startCounting = false) {
  const [count, setCount] = useState(0)
  const hasRun = useRef(false)

  useEffect(() => {
    if (!startCounting || hasRun.current) return
    hasRun.current = true
    if (target === 0) {
      setCount(0)
      return
    }

    const start = performance.now()

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [target, duration, startCounting])

  return count
}

function StatCard({ target, suffix, prefix = '', label, delay, isInView }) {
  const count = useCounter(target, 2200, isInView)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
      className="glass rounded-2xl p-8 md:p-10 text-center transition-all duration-500 hover:border-accent-blue/15 hover:-translate-y-1"
    >
      <div className="flex items-baseline justify-center gap-1 mb-3">
        {prefix && <span className="text-2xl md:text-3xl font-[700] text-gradient">{prefix}</span>}
        <span className="text-[48px] md:text-[60px] font-[800] tracking-[-3px] text-gradient">
          {target === 0 ? '0' : count.toLocaleString()}
        </span>
        <span className="text-2xl md:text-3xl font-[700] text-gradient">{suffix}</span>
      </div>
      <p className="text-sm text-white/30 leading-relaxed whitespace-pre-line">{label}</p>
    </motion.div>
  )
}

export default function Outcomes() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const stats = [
    { target: 50, suffix: '+', label: 'Placements improved\nper campus' },
    { target: 2, suffix: ' Cr', prefix: 'Rs', label: 'Impact value\ndelivered' },
    { target: 3, suffix: 'x', label: 'Placement rate\nimprovement' },
    { target: 10000, suffix: '+', label: 'Students placed\ninto careers' },
  ]

  return (
    <section id="outcomes" ref={ref} className="relative section-padding overflow-hidden bg-black">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[400px] bg-[radial-gradient(circle,rgba(59,130,246,0.05),transparent_60%)] pointer-events-none" />

      <div className="section-shell section-shell-wide text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-[13px] font-semibold tracking-[3px] uppercase text-accent-blue mb-5"
        >
          The Outcomes
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[clamp(32px,5vw,60px)] font-[800] tracking-[-2px] leading-[1.05] mb-6"
        >
          Results That Speak
          <br />
          <span className="text-gradient">For Themselves</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full mb-14 flex justify-center"
        >
          <p className="max-w-[18ch] text-center [text-wrap:balance] text-[clamp(18px,2vw,22px)] font-medium text-white/55 leading-[1.45]">
            We don't promise transformation. We measure it.
          </p>
        </motion.div>

        <div className="outcomes-grid">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} delay={0.3 + i * 0.1} isInView={isInView} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="outcomes-testimonial glass rounded-3xl p-10 md:p-12"
        >
          <p className="text-lg text-white/55 leading-[1.9] italic mb-8">
            "Within one semester, our students started receiving offers from companies that
            had never recruited from our campus before."
          </p>
          <div className="flex items-center gap-4 justify-center">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
              MS
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold">Dr. Meera Sharma</div>
              <div className="text-xs text-white/30">Dean of Academics, National Institute of Engineering</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
