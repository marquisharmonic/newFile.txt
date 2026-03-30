import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const FRAMEWORKS = [
  {
    id: 'identity-matrix',
    name: 'Identity Matrix',
    tagline: 'Map who you are to what you build.',
    description: 'For leaders whose work has drifted from their core. You\'ll align your skills, values, and market position into one coherent system.',
    icon: '◎',
    bestFor: 'Identity-first builders',
  },
  {
    id: 'destroyer-cqb',
    name: 'Destroyer + CQB',
    tagline: 'Eliminate ruthlessly. Execute precisely.',
    description: 'For operators carrying too much. You\'ll cut what doesn\'t compound, then deploy close-quarters tactics on your one priority.',
    icon: '◈',
    bestFor: 'High-load operators',
  },
  {
    id: 'neural-deploy',
    name: 'Neural Deploy',
    tagline: 'Wire your brain to your strategy.',
    description: 'For thinkers who move slowly in a fast world. You\'ll reprogram decision loops, reduce cognitive drag, and execute from clarity.',
    icon: '◉',
    bestFor: 'Strategic thinkers',
  },
]

export default function FrameworkSelect() {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const [selected, setSelected] = useState(state.selectedFramework || null)

  const handleSelect = (id) => setSelected(id)

  const handleCommit = () => {
    dispatch({ type: 'SET_FRAMEWORK', payload: selected })
    navigate('/sprint')
  }

  return (
    <div className="portal-container bg-brand-offwhite">
      {/* Header */}
      <div className="px-6 pt-6 pb-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs font-semibold tracking-widest text-brand-gold uppercase mb-1">
            Phase 3 — Command Center
          </p>
          <h1 className="text-2xl font-bold text-brand-black tracking-tight leading-snug">
            Choose your framework.
          </h1>
          <p className="text-sm text-brand-black/50 mt-1">
            All three are matched to your profile. One will be your primary weapon.
          </p>
        </motion.div>
      </div>

      {/* Framework cards */}
      <div className="flex-1 px-6 pb-4 flex flex-col gap-3">
        {FRAMEWORKS.map((fw, i) => (
          <motion.button
            key={fw.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.4 }}
            onClick={() => handleSelect(fw.id)}
            whileTap={{ scale: 0.98 }}
            className={`w-full text-left rounded-2xl p-5 border-2 transition-all duration-200 ${
              selected === fw.id
                ? 'border-brand-gold bg-brand-white shadow-md'
                : 'border-brand-black/8 bg-brand-white'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className={`text-xl transition-colors ${
                  selected === fw.id ? 'text-brand-gold' : 'text-brand-black/30'
                }`}>
                  {fw.icon}
                </span>
                <div>
                  <p className={`text-base font-bold tracking-tight transition-colors ${
                    selected === fw.id ? 'text-brand-black' : 'text-brand-black/80'
                  }`}>
                    {fw.name}
                  </p>
                  <p className="text-xs text-brand-black/40 font-medium">{fw.bestFor}</p>
                </div>
              </div>
              {selected === fw.id && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-5 h-5 rounded-full bg-brand-gold flex items-center justify-center shrink-0"
                >
                  <span className="text-brand-white text-xs font-bold">✓</span>
                </motion.span>
              )}
            </div>
            <p className="text-sm font-semibold text-brand-black/80 italic mb-2">
              "{fw.tagline}"
            </p>
            <p className="text-sm text-brand-black/55 leading-relaxed">
              {fw.description}
            </p>
          </motion.button>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="px-6 pb-8 pt-2"
      >
        <button
          onClick={handleCommit}
          disabled={!selected}
          className={`w-full font-bold text-base rounded-2xl py-4 transition-all duration-200 ${
            selected
              ? 'bg-brand-gold text-brand-white active:scale-95'
              : 'bg-brand-black/10 text-brand-black/30 cursor-not-allowed'
          }`}
        >
          Lock In My Framework →
        </button>
      </motion.div>
    </div>
  )
}
