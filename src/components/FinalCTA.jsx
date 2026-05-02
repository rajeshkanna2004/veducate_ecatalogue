import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { assetUrl } from '../utils/assets'

export default function FinalCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1])

  const scrollTo = (id) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section ref={ref} className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <motion.div style={{ scale: bgScale }} className="absolute inset-0 z-0">
        <img
          src={assetUrl('assets/8th image.png')}
          alt="Success"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/10 via-transparent to-accent-purple/10" />
      </motion.div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(59,130,246,0.08),transparent_50%)] pointer-events-none z-[1]" />

      <div className="relative z-10 text-center max-w-[800px] px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[clamp(32px,5.5vw,68px)] font-[900] leading-[1.02] tracking-[-2px] mb-6"
        >
          Transform your campus into a{' '}
          <span className="text-gradient">placement powerhouse.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full mb-8 flex justify-center"
        >
          <p className="max-w-[18ch] text-center [text-wrap:balance] text-[clamp(18px,2vw,22px)] font-medium text-white/55 leading-[1.45]">
            Start with a pilot. See real results.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('#contact') }} className="btn-primary">
            Request Demo
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('#contact') }} className="btn-ghost">
            Start Pilot Program
          </a>
        </motion.div>
      </div>
    </section>
  )
}
