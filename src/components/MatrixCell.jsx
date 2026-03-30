import { motion } from 'framer-motion'

export default function MatrixCell({ title, value, variant = 'light', delay = 0 }) {
  const isDark = variant === 'dark'
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      className={`rounded-xl p-4 flex flex-col gap-1 ${
        isDark
          ? 'bg-brand-black text-brand-offwhite'
          : 'bg-brand-offwhite border border-brand-gold/30 text-brand-black'
      }`}
    >
      <span className={`text-xs font-semibold tracking-widest uppercase ${
        isDark ? 'text-brand-gold' : 'text-brand-black/50'
      }`}>
        {title}
      </span>
      <span className={`text-sm font-medium leading-snug ${
        isDark ? 'text-brand-offwhite' : 'text-brand-black'
      }`}>
        {value || '—'}
      </span>
    </motion.div>
  )
}
