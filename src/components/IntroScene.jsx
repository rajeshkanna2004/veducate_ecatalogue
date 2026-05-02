import { useState } from 'react'
import { motion } from 'framer-motion'
import { assetUrl } from '../utils/assets'

export default function IntroScene() {
  const [showCopy, setShowCopy] = useState(false)

  const handleTimeUpdate = (event) => {
    const video = event.currentTarget
    if (!Number.isFinite(video.duration) || video.duration <= 0) return

    const shouldShow = video.currentTime >= video.duration - 2
    if (shouldShow !== showCopy) {
      setShowCopy(shouldShow)
    }
  }

  const handleEnded = () => {
    setShowCopy(true)
  }

  return (
    <section id="intro" className="intro-scene">
      <div className="scene-media">
        <video
          autoPlay
          muted
          playsInline
          className="video-bg"
          poster={assetUrl('assets/6th image.png')}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
        >
          <source src={assetUrl('assets/6th intro video.mp4')} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/85 z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/20 z-[2]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={showCopy ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="intro-copy"
      >
        <h1 className="intro-headline">
          <span className="intro-headline-white">DON'T JUST LEARN TECH,</span>
          <br />
          <span className="intro-headline-blue">BUILD IT</span>
        </h1>
      </motion.div>
    </section>
  )
}
