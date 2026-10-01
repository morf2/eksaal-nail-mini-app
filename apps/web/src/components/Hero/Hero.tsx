import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

// Placeholder media (Mixkit / Unsplash, commercial-use license) — replace with real EKSAAL NAIL footage/photography.
const HERO_VIDEO = '/hero.mp4'
const HERO_IMAGE = '/hero-placeholder.jpg'

// Underlying clip may be longer than 4-5s (no trimming tool available in this environment) —
// loop only the first LOOP_SECONDS so the on-screen result matches the 4-5s loop spec.
const LOOP_SECONDS = 5

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const navigate = useNavigate()

  const [videoFailed, setVideoFailed] = useState(false)
  const [mediaReady, setMediaReady] = useState(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  const handleTimeUpdate = () => {
    const video = videoRef.current
    if (video && video.currentTime >= LOOP_SECONDS) {
      video.currentTime = 0
    }
  }

  return (
    <section
      ref={containerRef}
      className="relative mx-3 mt-3 h-[76vh] min-h-[570px] max-h-[760px] overflow-hidden rounded-[2.3rem] bg-surface shadow-[0_24px_70px_rgba(111,67,79,0.18)] lg:mx-6"
    >
      {!videoFailed ? (
        <motion.video
          ref={videoRef}
          src={HERO_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onCanPlay={() => setMediaReady(true)}
          onError={() => setVideoFailed(true)}
          style={{ y: mediaY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: mediaReady ? 1 : 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-0 -top-16 h-[calc(100%+8rem)] w-full object-cover"
        />
      ) : (
        <motion.img
          src={HERO_IMAGE}
          alt="EKSAAL NAIL"
          onLoad={() => setMediaReady(true)}
          style={{ y: mediaY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: mediaReady ? 1 : 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-0 -top-16 h-[calc(100%+8rem)] w-full object-cover"
        />
      )}

      <div className="absolute inset-0 bg-[#5e3945]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#f6e7e9] via-[#efd7dc]/30 to-white/10" />

      <div className="relative flex h-full flex-col justify-between p-7 pb-9 sm:p-10">
        <div className="flex items-start justify-between">
          <div className="rounded-full border border-[#4b343b]/15 bg-white/55 px-4 py-2 font-body text-[10px] uppercase tracking-[0.28em] text-heading backdrop-blur-lg">
            Nail studio · Barnaul
          </div>
          <span className="font-heading text-2xl text-heading">✦</span>
        </div>

        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-heading text-[4.35rem] font-normal leading-[0.78] tracking-[-0.08em] text-heading sm:text-8xl">
              eksaal
            </p>
            <p className="ml-2 mt-5 font-body text-xs uppercase tracking-[0.72em] text-heading">N A I L</p>
          </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-sm font-heading text-3xl leading-[1.08] text-heading sm:text-5xl"
        >
          Маникюр как часть твоего образа
        </motion.h1>

        <motion.button
          type="button"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{
            scale: 1.03,
            boxShadow: '0 14px 32px -8px rgba(217,143,167,0.6)',
          }}
          whileTap={{ scale: 0.96 }}
          onClick={() => navigate('/booking')}
          className="w-full rounded-full bg-heading px-9 py-4 font-body text-xs font-medium uppercase tracking-[0.22em] text-white shadow-[0_14px_36px_rgba(53,35,41,0.24)] transition-shadow sm:w-fit"
        >
          Записаться
        </motion.button>
        </div>
      </div>
    </section>
  )
}
