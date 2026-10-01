import { motion } from 'framer-motion'

interface ServiceCardProps {
  name: string
  price: string
  index: number
}

export default function ServiceCard({ name, price, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileTap={{ scale: 0.98 }}
      className="flex items-center justify-between gap-4 rounded-[1.35rem] border border-[#9b6577]/15 bg-white/55 px-5 py-5 shadow-[0_10px_30px_rgba(103,66,78,0.06)] backdrop-blur"
    >
      <span className="font-body text-sm text-text">{name}</span>
      <span className="font-body text-xs font-medium uppercase tracking-[0.08em] text-accent">{price}</span>
    </motion.div>
  )
}
