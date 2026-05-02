import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { assetUrl } from '../utils/assets'

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-30px' })

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer ref={ref} className="relative border-t border-white/[0.04] pt-14 pb-0 bg-black">
      <div className="section-shell">
        <motion.div initial={{ opacity: 0, y: 15 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between gap-10 mb-10">
          {/* Brand */}
          <div className="max-w-[280px]">
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="inline-flex mb-4">
              <img src={assetUrl('assets/logo.png')} alt="Veducate" className="h-7 w-auto object-contain brightness-110" />
            </a>
            <p className="text-[13px] text-white/25 leading-[1.8]">Transforming traditional education into an outcome-driven placement ecosystem.</p>
          </div>

          {/* Links */}
          <div className="flex gap-14 flex-wrap">
            <div className="flex flex-col gap-2.5">
              <h4 className="text-[11px] font-semibold tracking-[1.5px] uppercase text-white/40 mb-1">Platform</h4>
              {['AI Learning', 'Immersive Labs', 'Career System'].map((l) => (
                <a key={l} href="#scenes" onClick={(e) => { e.preventDefault(); scrollTo('#scenes') }}
                  className="text-[13px] text-white/25 hover:text-white transition-colors">{l}</a>
              ))}
            </div>
            <div className="flex flex-col gap-2.5">
              <h4 className="text-[11px] font-semibold tracking-[1.5px] uppercase text-white/40 mb-1">Company</h4>
              {[{ l: 'About', h: '#contact' }, { l: 'Results', h: '#outcomes' }, { l: 'Contact', h: '#contact' }].map((item) => (
                <a key={item.l} href={item.h} onClick={(e) => { e.preventDefault(); scrollTo(item.h) }}
                  className="text-[13px] text-white/25 hover:text-white transition-colors">{item.l}</a>
              ))}
            </div>
            <div className="flex flex-col gap-2.5">
              <h4 className="text-[11px] font-semibold tracking-[1.5px] uppercase text-white/40 mb-1">Connect</h4>
              <a href="mailto:hr@veducateacademy.com" className="text-[13px] text-white/25 hover:text-white transition-colors">hr@veducateacademy.com</a>
              <a href="https://www.veducateacademy.com" target="_blank" rel="noopener noreferrer" className="text-[13px] text-white/25 hover:text-white transition-colors">veducateacademy.com</a>
            </div>
          </div>
        </motion.div>

        <div className="border-t border-white/[0.04] py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-white/12">© {new Date().getFullYear()} Veducate. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="text-[12px] text-white/12 hover:text-white/30 transition-colors">Privacy</a>
            <a href="#" className="text-[12px] text-white/12 hover:text-white/30 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
