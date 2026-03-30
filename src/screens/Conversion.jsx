import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const NEXT_JOURNEYS = [
  {
    title: 'The Revenue Protocol',
    desc: 'A 30-day system for monetizing your capacity matrix.',
    tag: 'Coming Soon',
  },
  {
    title: 'The Operator\'s Edge',
    desc: 'Advanced Destroyer + CQB for scaling execution without burnout.',
    tag: 'Coming Soon',
  },
  {
    title: 'Neural Architecture',
    desc: 'Deep AI integration for the strategic executive mind.',
    tag: 'Coming Soon',
  },
]

export default function Conversion() {
  const navigate = useNavigate()
  const { state } = useApp()
  const { sprintDays, selectedFramework } = state
  const wins = sprintDays.filter(Boolean).length

  return (
    <div className="portal-container bg-brand-offwhite">
      {/* Hero */}
      <div className="px-6 pt-8 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold tracking-widest text-brand-gold uppercase mb-3">
            MAEX
          </p>
          <h1 className="text-3xl font-bold text-brand-black tracking-tighter leading-tight mb-3">
            You've crossed the threshold.
          </h1>
          <p className="text-base text-brand-black/60 leading-relaxed font-medium">
            The portal is just the beginning. You now have a system, a framework, and evidence that your ideas are solid. What you build next is your move.
          </p>
        </motion.div>
      </div>

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="mx-6 mb-6 bg-brand-black rounded-2xl p-6 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-brand-gold/20 border-2 border-brand-gold flex items-center justify-center mx-auto mb-3">
          <span className="text-brand-gold text-2xl font-bold">◉</span>
        </div>
        <p className="text-brand-white font-bold text-lg tracking-tight">Purpose Portal Graduate</p>
        <p className="text-brand-white/40 text-xs mt-1 font-medium">MAEx Transformation Series</p>
        {wins > 0 && (
          <p className="text-brand-gold text-sm font-semibold mt-2">
            {wins} win{wins !== 1 ? 's' : ''} logged in 7 days
          </p>
        )}
      </motion.div>

      {/* Community CTA */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="px-6 mb-4"
      >
        <button
          onClick={() => {
            // TODO: Replace with MAEx community link
            alert('MAEx Community access coming soon. Stay tuned.')
          }}
          className="w-full bg-brand-red text-brand-white font-bold text-base rounded-2xl py-4 active:scale-95 transition-transform"
        >
          Join the MAEx Community
        </button>
        <p className="text-center text-xs text-brand-black/35 mt-2 font-medium">
          Connect with other portal graduates
        </p>
      </motion.div>

      {/* Next journeys */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="px-6 mb-6"
      >
        <p className="text-xs font-semibold tracking-widest text-brand-black/40 uppercase mb-3">
          Next Journeys
        </p>
        <div className="flex flex-col gap-3">
          {NEXT_JOURNEYS.map((j, i) => (
            <motion.div
              key={j.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 + i * 0.08 }}
              className="bg-brand-white rounded-2xl p-4 border border-brand-black/6 flex items-start justify-between gap-3"
            >
              <div className="flex-1">
                <p className="text-sm font-bold text-brand-black">{j.title}</p>
                <p className="text-xs text-brand-black/50 mt-0.5 leading-snug">{j.desc}</p>
              </div>
              <span className="shrink-0 text-xs font-semibold text-brand-gold/70 bg-brand-gold/10 px-2 py-1 rounded-lg">
                {j.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Restart */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="px-6 pb-10"
      >
        <button
          onClick={() => navigate('/diagnose')}
          className="w-full bg-brand-black/8 text-brand-black font-semibold text-sm rounded-2xl py-3 active:scale-95 transition-transform"
        >
          Run Another Sprint
        </button>
      </motion.div>
    </div>
  )
}
