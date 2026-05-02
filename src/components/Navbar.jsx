import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { assetUrl } from '../utils/assets'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Experience', href: '#scenes' },
    { label: 'Results', href: '#outcomes' },
    { label: 'About', href: '#contact' },
    { label: 'Contact', href: '#contact' },
  ]

  const scrollTo = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 ${
          scrolled
            ? 'bg-black/80 backdrop-blur-2xl border-b border-white/[0.06] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="w-full px-6 relative h-16 md:h-18">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center">
            <img src={assetUrl('assets/logo.png')} alt="Veducate" className="h-24 w-auto object-contain brightness-110" />
          </a>

          <div className="hidden md:flex items-center gap-12 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {links.map((link) => (
              <a key={link.href + link.label} href={link.href} onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
                className="text-[13px] font-normal text-white/45 hover:text-white transition-colors duration-300">
                {link.label}
              </a>
            ))}
          </div>

          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('#contact') }}
            className="hidden md:inline-flex absolute right-6 top-1/2 -translate-y-1/2 text-[13px] font-medium px-5 py-2 rounded-lg bg-accent-blue/10 text-accent-blue border border-accent-blue/20 hover:bg-accent-blue/20 hover:border-accent-blue/40 transition-all duration-300">
            Request Demo
          </a>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 p-2 bg-transparent border-none cursor-pointer" aria-label="Menu">
            <motion.span animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} className="w-5 h-[2px] bg-white/70 rounded-full block" />
            <motion.span animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }} className="w-5 h-[2px] bg-white/70 rounded-full block" />
            <motion.span animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} className="w-5 h-[2px] bg-white/70 rounded-full block" />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed top-[56px] left-0 w-full z-[999] bg-black/95 backdrop-blur-3xl border-b border-white/[0.06] md:hidden">
            <div className="flex flex-col px-6 py-5 gap-3">
              {links.map((link) => (
                <a key={link.href + link.label} href={link.href} onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
                  className="text-base text-white/50 hover:text-white transition-colors py-2">{link.label}</a>
              ))}
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('#contact') }}
                className="btn-primary text-center justify-center mt-2 text-sm">Request Demo</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
