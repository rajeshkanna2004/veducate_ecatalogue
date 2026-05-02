import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function ProductShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const products = [
    {
      num: '01',
      title: 'AI-Powered\nLearning Platform',
      desc: 'Coding practice with instant AI feedback. Auto-grading that frees faculty to teach, not evaluate. Real-time dashboards that reveal every student\'s progress.',
      features: ['Adaptive coding challenges', 'Automated assessment & grading', 'Faculty analytics dashboard', 'Real-time student tracking'],
      image: '/assets/6th image.png',
      glowColor: 'from-accent-blue/20',
      accentColor: 'text-accent-blue',
      borderHover: 'hover:border-accent-blue/20',
    },
    {
      num: '02',
      title: 'Immersive\nEngineering Labs',
      desc: 'Students don\'t just read about jet engines — they explore one. Interactive 3D models of transformers, aircraft, and industrial systems make complex engineering tangible.',
      features: ['Interactive 3D engineering models', 'Hands-on virtual exploration', 'Hardware provided — zero burden', 'Curriculum-aligned experiences'],
      image: '/assets/2nd image.png',
      glowColor: 'from-accent-purple/20',
      accentColor: 'text-accent-purple',
      borderHover: 'hover:border-accent-purple/20',
    },
    {
      num: '03',
      title: 'Career\nEcosystem',
      desc: 'From student profiles to managed internships and direct recruiter access — Veducate creates a pipeline from campus to career.',
      features: ['Dynamic student portfolios', 'Managed internship programs', 'Direct recruiter network', 'Placement analytics & reporting'],
      image: '/assets/5th image.png',
      glowColor: 'from-accent-green/20',
      accentColor: 'text-accent-green',
      borderHover: 'hover:border-accent-green/20',
    },
    {
      num: '04',
      title: 'Dashboard\nAnalytics',
      desc: 'Comprehensive analytics that give institutions complete visibility into student performance, placement rates, and program effectiveness.',
      features: ['Real-time performance metrics', 'Placement rate tracking', 'ROI measurement tools', 'Custom report generation'],
      image: '/assets/4th image.png',
      glowColor: 'from-accent-cyan/20',
      accentColor: 'text-accent-cyan',
      borderHover: 'hover:border-accent-cyan/20',
    },
  ]

  return (
    <section id="showcase" ref={ref} className="relative section-padding overflow-hidden bg-dark-950">
      {/* Top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[13px] font-semibold tracking-[3px] uppercase text-accent-cyan mb-5"
          >
            The Platform
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[clamp(32px,5vw,60px)] font-[800] tracking-[-2px] leading-[1.05] mb-6"
          >
            One Ecosystem.
            <br />
            <span className="text-gradient">Four Transformations.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[clamp(16px,1.6vw,19px)] text-white/40 max-w-[600px] mx-auto leading-[1.8]"
          >
            Veducate replaces fragmented tools with a unified platform that takes students
            from day one to day one of their career.
          </motion.p>
        </div>

        {/* Product Cards */}
        <div className="space-y-24">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.15 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                i % 2 !== 0 ? 'lg:direction-rtl' : ''
              }`}
              style={i % 2 !== 0 ? { direction: 'rtl' } : {}}
            >
              {/* Text */}
              <div style={{ direction: 'ltr' }}>
                <span className={`text-sm font-bold tracking-[2px] ${product.accentColor} mb-4 block`}>
                  {product.num}
                </span>
                <h3 className="text-[clamp(28px,3.5vw,44px)] font-[800] tracking-[-1px] leading-[1.1] mb-5 whitespace-pre-line">
                  {product.title}
                </h3>
                <p className="text-base text-white/45 leading-[1.8] mb-8">{product.desc}</p>
                <ul className="flex flex-col gap-3">
                  {product.features.map((f, fi) => (
                    <li key={fi} className="flex items-center gap-3 text-[15px] text-white/55">
                      <span className="text-accent-green font-bold text-base">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Image */}
              <div style={{ direction: 'ltr' }} className={`relative rounded-3xl overflow-hidden border border-white/[0.06] group ${product.borderHover} transition-all duration-500`}>
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  className="w-full h-[320px] md:h-[400px] object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-[1.04]"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${product.glowColor} to-transparent opacity-20 pointer-events-none`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
