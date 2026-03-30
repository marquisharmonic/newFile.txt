import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import NeuralBackground from '../components/NeuralBackground'
import { usePaymentGate } from '../hooks/usePaymentGate'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
})

export default function Landing() {
  const navigate = useNavigate()
  const { handleCheckout } = usePaymentGate()

  const onCTA = () => {
    handleCheckout()
    navigate('/diagnose')
  }

  return (
    <div className="portal-container bg-brand-offwhite">
      <NeuralBackground />

      {/* Top bar */}
      <div
        className="relative z-10 flex items-center justify-between px-6 pt-6 pb-2"
        style={{ zIndex: 10 }}
      >
        <span className="text-xs font-bold tracking-widest text-brand-black uppercase">
          MAEX
        </span>
        <span className="flex items-center gap-1.5 text-xs text-brand-black/40 font-medium">
          <span
            className="w-2 h-2 rounded-full bg-brand-red"
            style={{ animation: 'neuralPulse 2s ease-in-out infinite' }}
          />
          Live
        </span>
      </div>

      {/* Hero */}
      <div className="relative z-10 flex flex-col px-6 pt-10 pb-6" style={{ zIndex: 10 }}>
        <motion.p
          {...fadeUp(0.05)}
          className="text-xs font-semibold tracking-widest text-brand-gold uppercase mb-4"
        >
          Marquis Alan Experience
        </motion.p>

        <motion.h1
          {...fadeUp(0.1)}
          className="text-5xl font-bold text-brand-black leading-none tracking-tighter mb-3"
        >
          Purpose
          <br />
          Portal
        </motion.h1>

        <motion.p
          {...fadeUp(0.2)}
          className="text-xl font-semibold text-brand-black/80 tracking-tight mb-2"
        >
          From Paralysis to Momentum.
        </motion.p>

        <motion.p
          {...fadeUp(0.28)}
          className="text-sm text-brand-black/50 font-medium mb-8"
        >
          Built for executives and entrepreneurs at $100K–$10M.
        </motion.p>

        {/* Divider */}
        <motion.div
          {...fadeUp(0.33)}
          className="w-10 h-0.5 bg-brand-gold mb-8"
        />

        {/* Proof points */}
        <motion.div {...fadeUp(0.38)} className="flex flex-col gap-4 mb-10">
          {[
            { icon: '◎', text: 'Name your exact crisis in 3 minutes.' },
            { icon: '◈', text: 'Build your personal command system.' },
            { icon: '◉', text: 'Win your first 7 days with precision.' },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-start gap-3">
              <span className="text-brand-gold text-base mt-0.5 shrink-0">{icon}</span>
              <span className="text-sm font-medium text-brand-black/80 leading-snug">{text}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div {...fadeUp(0.48)}>
          <button
            onClick={onCTA}
            className="w-full bg-brand-gold text-brand-white font-bold text-base rounded-2xl py-4 px-6 tracking-tight shadow-sm active:scale-95 transition-transform duration-100"
            style={{ letterSpacing: '-0.01em' }}
          >
            Begin Your Transformation — $1,500
          </button>
          <p className="text-center text-xs text-brand-black/35 mt-3 font-medium">
            One-time investment. No subscription. Full access.
          </p>
        </motion.div>
      </div>

      {/* Bottom section */}
      <motion.div
        {...fadeUp(0.55)}
        className="relative z-10 mt-auto px-6 pb-8 pt-4"
        style={{ zIndex: 10 }}
      >
        <div className="bg-brand-white rounded-2xl p-5 border border-brand-black/6">
          <p className="text-xs font-semibold text-brand-black/40 tracking-widest uppercase mb-3">
            What's inside
          </p>
          <div className="flex flex-col gap-2">
            {[
              'Phase 1 — Mental Reset (3 min)',
              'Phase 2 — Capacity Matrix',
              'Phase 3 — Command Center + 7-Day Sprint',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-brand-gold font-bold text-xs">0{i + 1}</span>
                <span className="text-sm font-medium text-brand-black/70">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
