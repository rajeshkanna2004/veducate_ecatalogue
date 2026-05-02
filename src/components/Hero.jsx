import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { assetUrl } from '../utils/assets'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.3])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const scrollTo = (id) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section ref={ref} id="hero" className="scene">
      {/* Video Background with zoom on scroll */}
      <motion.div style={{ scale }} className="scene-media">
        <video
          key="hero-video-7"
          autoPlay muted loop playsInline
          className="video-bg"
          poster={assetUrl('assets/7th image.png')}
        >
          <source src={assetUrl('assets/hero-video-7.mp4')} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/8 via-transparent to-accent-purple/8 z-[2]" />
      </motion.div>

      {/* Ambient glow */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[radial-gradient(circle,rgba(59,130,246,0.1),transparent_60%)] animate-pulse-glow pointer-events-none z-[3]" />

      {/* Content */}
      <motion.div style={{ y: textY, opacity }} className="scene-content text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="inline-flex items-center gap-2 px-5 py-2 mb-8 rounded-full text-[13px] font-medium text-accent-blue/90 bg-accent-blue/8 border border-accent-blue/15"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-dot-pulse" />
          Partnering with 50+ Engineering Colleges
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-[clamp(36px,7vw,86px)] font-[900] leading-[0.98] tracking-[-3px] mb-7"
        >
          Transforming Campus Learning
          <br />
          Into{' '}
          <span className="text-gradient">Career Outcomes.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-[clamp(15px,1.8vw,20px)] font-light text-white/60 text-center max-w-[840px] mx-auto mb-12 leading-[1.7]"
        >
          AI learning, immersive engineering labs, and career systems
          designed to increase student placements.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('#contact') }} className="btn-primary">
            Request Demo
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </a>
          <a href="#scenes" onClick={(e) => { e.preventDefault(); scrollTo('#scenes') }} className="btn-ghost">
            Start Pilot Program
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <div className="w-px h-10 bg-gradient-to-b from-accent-blue/50 to-transparent animate-scroll-line" />
        <span className="text-[11px] font-medium tracking-[2px] uppercase text-white/20">Scroll to explore</span>
      </motion.div>
    </section>
  )
}
