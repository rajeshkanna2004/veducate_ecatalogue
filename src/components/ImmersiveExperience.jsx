import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

export default function ImmersiveExperience() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const isInView = useInView(textRef, { once: true, margin: '-100px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const imgScale1 = useTransform(scrollYProgress, [0, 0.5], [0.85, 1])
  const imgY1 = useTransform(scrollYProgress, [0, 1], [80, -80])
  const imgScale2 = useTransform(scrollYProgress, [0.2, 0.7], [0.85, 1])
  const imgY2 = useTransform(scrollYProgress, [0, 1], [120, -60])
  const videoOpacity = useTransform(scrollYProgress, [0, 0.3], [0.3, 0.7])

  const images = [
    { src: '/assets/1st image.png', alt: 'VR Engineering Interaction', label: 'Virtual Reality Lab' },
    { src: '/assets/3rd image.png', alt: 'Innovation Lab Experience', label: 'Hands-on Exploration' },
    { src: '/assets/2nd image.png', alt: 'Jet Engine Model', label: 'Jet Engine Cross-Section' },
    { src: '/assets/4th image.png', alt: 'Transformer Model', label: 'Advanced Turbine Model' },
  ]

  return (
    <section ref={sectionRef} id="immersive" className="relative py-0 overflow-hidden">
      {/* Video Background */}
      <motion.div style={{ opacity: videoOpacity }} className="absolute inset-0 z-0">
        <video autoPlay muted loop playsInline className="video-bg">
          <source src="/assets/2nd video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10">
        {/* Text Section */}
        <div ref={textRef} className="section-padding text-center max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[13px] font-semibold tracking-[3px] uppercase text-accent-purple mb-5"
          >
            Immersive Experience
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[clamp(32px,5vw,64px)] font-[800] tracking-[-2px] leading-[1.05] mb-6"
          >
            Don't Just Learn.
            <br />
            <span className="text-gradient">Explore. Interact. Understand.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[clamp(16px,1.6vw,19px)] text-white/40 max-w-[620px] mx-auto mb-8 leading-[1.8]"
          >
            Step inside a jet engine. Rotate a transformer. Explore an aircraft from
            wing to turbine. This is engineering education reimagined.
          </motion.p>
        </div>

        {/* Parallax Image Gallery */}
        <div className="max-w-[1400px] mx-auto px-6 pb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Large featured image */}
            <motion.div
              style={{ scale: imgScale1, y: imgY1 }}
              className="relative rounded-3xl overflow-hidden border border-white/[0.06] group"
            >
              <img
                src={images[0].src}
                alt={images[0].alt}
                loading="lazy"
                className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-[1.2s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="glass-strong inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white/90">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-accent-blue">
                    <polygon points="9.5,7.5 16.5,12 9.5,16.5" />
                  </svg>
                  {images[0].label}
                </div>
              </div>
            </motion.div>

            {/* Stacked images */}
            <div className="flex flex-col gap-8">
              <motion.div
                style={{ scale: imgScale2, y: imgY2 }}
                className="relative rounded-3xl overflow-hidden border border-white/[0.06] group"
              >
                <img
                  src={images[1].src}
                  alt={images[1].alt}
                  loading="lazy"
                  className="w-full h-[230px] md:h-[240px] object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="glass-strong inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-white/80">
                    {images[1].label}
                  </span>
                </div>
              </motion.div>

              <div className="grid grid-cols-2 gap-6">
                {images.slice(2).map((img, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.4 + i * 0.2 }}
                    className="relative rounded-2xl overflow-hidden border border-white/[0.06] group"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full h-[200px] md:h-[230px] object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <span className="text-[11px] font-medium text-white/60 glass-strong px-2.5 py-1 rounded-md">
                        {img.label}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
