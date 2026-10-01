import { motion } from 'framer-motion'
import { useEffect } from 'react'

interface SplashScreenProps {
  onFinished: () => void
}

export default function SplashScreen({ onFinished }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(onFinished, 1400)
    return () => clearTimeout(timer)
  }, [onFinished])

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[radial-gradient(circle_at_center,#f3dce1_0%,#fbf5f5_58%,#f8f0f1_100%)]"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center"
      >
        <span className="font-heading text-6xl leading-none tracking-[-0.08em] text-heading">eksaal</span>
        <span className="ml-2 mt-5 font-body text-[10px] uppercase tracking-[0.72em] text-heading">N A I L</span>
        <span className="mt-7 text-lg text-accent">✦</span>
      </motion.div>
    </motion.div>
  )
}
