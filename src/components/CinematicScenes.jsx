import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { assetUrl } from '../utils/assets'

/* ─── Individual Scene Component ─── */
function Scene({ id, media, overlay, text, subtext, align = 'center', theme = 'dark', index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.4 })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.05])
  const imgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
  const contentY = useTransform(scrollYProgress, [0.2, 0.5], [60, 0])
  const contentOpacity = useTransform(scrollYProgress, [0.15, 0.4, 0.75, 0.95], [0, 1, 1, 0])

  const isVideo = media?.endsWith('.mp4')
  const bgColor = theme === 'light' ? 'bg-[#fafafa]' : 'bg-black'
  const textColor = theme === 'light' ? 'text-black' : 'text-white'
  const subColor = theme === 'light' ? 'text-black/40' : 'text-white/40'

  const alignClass = {
    center: 'text-center items-center justify-center',
    left: 'text-left items-start justify-center',
    right: 'text-right items-end justify-center',
  }[align]

  return (
    <section
      ref={ref}
      id={id}
      className={`scene ${bgColor}`}
    >
      {/* Media */}
      <motion.div style={{ scale: imgScale, y: imgY }} className="scene-media">
        {isVideo ? (
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src={media} type="video/mp4" />
          </video>
        ) : (
          <img src={media} alt={text} className="w-full h-full object-cover" loading="lazy" />
        )}
      </motion.div>

      {/* Overlay */}
      <div className={`scene-overlay ${overlay || 'bg-gradient-to-b from-black/60 via-black/40 to-black/80'}`} />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className={`scene-content flex flex-col ${alignClass} px-6`}
      >
        {/* Scene number */}
        <motion.span
          className="text-[11px] font-bold tracking-[4px] uppercase text-accent-blue/60 mb-6"
        >
          {String(index + 1).padStart(2, '0')}
        </motion.span>

        {/* Main text */}
        <h2 className={`text-[clamp(32px,5.5vw,72px)] font-[800] leading-[1.02] tracking-[-2px] ${textColor} mb-4`}>
          {text}
        </h2>

        {/* Subtext */}
        {subtext && (
          <p className={`text-[clamp(14px,1.5vw,18px)] font-light ${subColor} max-w-[500px] leading-[1.8] ${
            align === 'center' ? 'mx-auto' : ''
          }`}>
            {subtext}
          </p>
        )}
      </motion.div>
    </section>
  )
}

/* ─── All Scenes ─── */
function BreakdownScene() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.45 })

  return (
    <section ref={ref} id="system-broken" className="breakdown-scene">
      <div className="breakdown-grain" />
      <div className="breakdown-ambient" />
      <div className="breakdown-copy" aria-live="polite">
        <h2 className={isInView ? 'breakdown-line breakdown-line-first' : 'breakdown-line'}>
          The system is broken.
        </h2>
        <h2 className={isInView ? 'breakdown-line breakdown-line-second' : 'breakdown-line'}>
          Not outdated. Broken.
        </h2>
      </div>
    </section>
  )
}

export default function CinematicScenes() {
  const scenes = [
    {
      id: 'scene-1',
      media: assetUrl('assets/11th-scene-image.png'),
      text: 'Academically qualified.\nIndustry unready.',
      subtext: 'But is traditional learning enough to get them hired?',
      overlay: 'bg-gradient-to-b from-black/50 via-black/30 to-black/70',
      align: 'center',
      theme: 'dark',
    },
    {
      id: 'scene-2',
      media: assetUrl('assets/12th-scene-image.png'),
      text: 'But learning alone\nisn\'t enough.',
      subtext: 'They need platforms that challenge, engage, and push boundaries.',
      overlay: 'bg-gradient-to-b from-black/60 via-black/40 to-black/80',
      align: 'center',
      theme: 'dark',
    },
    {
      id: 'scene-3',
      media: assetUrl('assets/13th-scene-image.png'),
      text: 'Skills are built\nthrough practice.',
      subtext: 'AI-powered coding, analytics, and real-time feedback.',
      overlay: 'bg-gradient-to-b from-black/70 via-black/50 to-black/80',
      align: 'center',
      theme: 'dark',
    },
    {
      id: 'scene-4',
      media: assetUrl('assets/3rd video.mp4'),
      text: 'Understanding comes\nfrom experience.',
      subtext: 'Immersive VR that brings engineering to life.',
      overlay: 'bg-gradient-to-b from-black/50 via-black/30 to-black/70',
      align: 'center',
      theme: 'dark',
    },
    {
      id: 'scene-5',
      media: assetUrl('assets/4 th video.mp4'),
      text: 'Explore engineering\nlike never before.',
      subtext: 'From jet engines to transformers — interact with what you study.',
      overlay: 'bg-gradient-to-b from-black/50 via-black/20 to-black/70',
      align: 'center',
      theme: 'dark',
    },
    {
      id: 'scene-6',
      media: assetUrl('assets/5th video.mp4'),
      text: 'Track progress.\nMeasure outcomes.',
      subtext: 'Dashboards that reveal every student\'s journey.',
      overlay: 'bg-gradient-to-b from-black/60 via-black/40 to-black/80',
      align: 'center',
      theme: 'dark',
    },
    {
      id: 'scene-7',
      media: assetUrl('assets/2nd video.mp4'),
      text: 'More skills.\nMore placements.\nReal impact.',
      subtext: 'From campus to career - the Veducate way.',
      overlay: 'bg-gradient-to-b from-black/50 via-black/30 to-black/70',
      align: 'center',
      theme: 'dark',
    },
  ]

  return (
    <div id="scenes">
      {scenes.map((scene, i) => (
        <div key={scene.id}>
          <Scene {...scene} index={i} />
          {i === 0 && <BreakdownScene />}
        </div>
      ))}
    </div>
  )
}
