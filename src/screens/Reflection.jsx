import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const FRAMEWORK_VALIDATION = {
  'identity-matrix': 'Your ideas were grounded in identity all along. You didn\'t need a new idea. You needed the clarity to own the ones you already had.',
  'destroyer-cqb': 'You proved that focus compounds. Every action you cut made your remaining actions more powerful. Precision over volume — always.',
  'neural-deploy': 'You rewired the loop. That\'s not a small thing — most people spend decades running the same program. You interrupted it in 7 days.',
}

const DEFAULT_VALIDATION = FRAMEWORK_VALIDATION['identity-matrix']

export default function Reflection() {
  const navigate = useNavigate()
  const { state } = useApp()
  const { sprintDays, selectedFramework, genesisBlock, matrixData } = state

  const wins = sprintDays.filter(Boolean)
  const validation = FRAMEWORK_VALIDATION[selectedFramework] || DEFAULT_VALIDATION

  const frameworkLabels = {
    'identity-matrix': 'Identity Matrix',
    'destroyer-cqb': 'Destroyer + CQB',
    'neural-deploy': 'Neural Deploy',
  }

  return (
    <div className="portal-container bg-brand-white">
      {/* Header */}
      <div className="px-6 pt-8 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold tracking-widest text-brand-gold uppercase mb-3">
            Results + Reflection
          </p>
          <h1 className="text-3xl font-bold text-brand-black tracking-tighter leading-tight">
            You already had this in you.
          </h1>
        </motion.div>
      </div>

      {/* Validation */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mx-6 mb-6 bg-brand-offwhite rounded-2xl p-5 border-l-4 border-brand-gold"
      >
        <p className="text-base font-medium text-brand-black/80 leading-relaxed">
          {validation}
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="px-6 mb-6"
      >
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Days Active', value: wins.length },
            { label: 'Wins Logged', value: wins.length },
            { label: 'Framework', value: frameworkLabels[selectedFramework]?.split(' ')[0] || '—' },
          ].map(({ label, value }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + i * 0.08 }}
              className="bg-brand-offwhite rounded-xl p-3 text-center border border-brand-black/6"
            >
              <p className="text-xl font-bold text-brand-gold">{value}</p>
              <p className="text-xs text-brand-black/40 font-medium mt-0.5">{label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Win log */}
      {wins.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="px-6 mb-6"
        >
          <p className="text-xs font-semibold tracking-widest text-brand-black/40 uppercase mb-3">
            Your Wins
          </p>
          <div className="flex flex-col gap-2">
            {wins.map((day, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.06 }}
                className="flex items-start gap-3 bg-brand-offwhite rounded-xl p-3 border border-brand-black/6"
              >
                <span className="text-brand-gold font-bold text-xs shrink-0 mt-0.5">D{i + 1}</span>
                <p className="text-sm font-medium text-brand-black/70 leading-snug">{day.win}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Genesis block reminder */}
      {genesisBlock && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mx-6 mb-6 bg-brand-black rounded-xl p-4"
        >
          <p className="text-xs font-semibold tracking-widest text-brand-gold uppercase mb-2">
            Your Genesis Block
          </p>
          <p className="text-sm text-brand-white/70 leading-relaxed font-medium line-clamp-4">
            {genesisBlock}
          </p>
        </motion.div>
      )}

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        className="px-6 pb-8"
      >
        <button
          onClick={() => navigate('/convert')}
          className="w-full bg-brand-gold text-brand-white font-bold text-base rounded-2xl py-4 active:scale-95 transition-transform"
        >
          What's Next →
        </button>
      </motion.div>
    </div>
  )
}
