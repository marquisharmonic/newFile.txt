import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'
import { useApp } from '../context/AppContext'

const BACKGROUND_CHIPS = [
  'Technology', 'Finance', 'Marketing', 'Operations',
  'Sales', 'Real Estate', 'Healthcare', 'Education',
  'Creative', 'Legal', 'Consulting', 'Manufacturing',
]

const INTENTIONS = [
  { id: 'income', label: 'Income', desc: 'I need to increase revenue now.' },
  { id: 'impact', label: 'Impact', desc: 'I need my work to mean more.' },
  { id: 'identity', label: 'Identity', desc: 'I need to know who I am in this chapter.' },
]

export default function MatrixInput() {
  const navigate = useNavigate()
  const { dispatch } = useApp()

  const [skills, setSkills] = useState('')
  const [background, setBackground] = useState([])
  const [commitment, setCommitment] = useState(5)
  const [intention, setIntention] = useState(null)
  const [customBg, setCustomBg] = useState('')

  const toggleChip = (chip) => {
    setBackground((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    )
  }

  const addCustom = () => {
    const val = customBg.trim()
    if (val && !background.includes(val)) {
      setBackground((prev) => [...prev, val])
    }
    setCustomBg('')
  }

  const isValid = skills.trim().length > 10 && background.length > 0 && intention

  const handleSubmit = () => {
    dispatch({
      type: 'SET_MATRIX_DATA',
      payload: { skills, background, commitment, intention },
    })
    navigate('/matrix/results')
  }

  return (
    <div className="portal-container bg-brand-offwhite">
      <ProgressBar step={1} total={2} label="Capacity Matrix" />

      <div className="flex-1 flex flex-col px-6 pb-8 pt-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs font-semibold tracking-widest text-brand-gold uppercase mb-1">
            Phase 2 — Capacity Matrix
          </p>
          <h1 className="text-2xl font-bold text-brand-black tracking-tight leading-snug">
            Map your capacity.
          </h1>
        </motion.div>

        {/* Section 1: Skills */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="bg-brand-white rounded-2xl p-5 border border-brand-black/6"
        >
          <label className="block text-xs font-semibold tracking-widest text-brand-black/40 uppercase mb-3">
            01 — Skills Inventory
          </label>
          <p className="text-sm text-brand-black/50 mb-3">
            What can you do that others struggle with?
          </p>
          <textarea
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="I can take complex ideas and make them actionable..."
            rows={4}
            className="w-full bg-brand-offwhite border border-brand-black/8 rounded-xl p-3 text-sm font-medium text-brand-black placeholder-brand-black/25 resize-none focus:outline-none focus:border-brand-gold transition-colors"
          />
        </motion.div>

        {/* Section 2: Background */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="bg-brand-white rounded-2xl p-5 border border-brand-black/6"
        >
          <label className="block text-xs font-semibold tracking-widest text-brand-black/40 uppercase mb-3">
            02 — Background Knowledge
          </label>
          <p className="text-sm text-brand-black/50 mb-3">
            Select your domain(s):
          </p>
          <div className="flex flex-wrap gap-2 mb-3">
            {BACKGROUND_CHIPS.map((chip) => (
              <button
                key={chip}
                onClick={() => toggleChip(chip)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 ${
                  background.includes(chip)
                    ? 'bg-brand-gold text-brand-white'
                    : 'bg-brand-offwhite text-brand-black/60 border border-brand-black/10'
                }`}
              >
                {chip}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={customBg}
              onChange={(e) => setCustomBg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addCustom()}
              placeholder="Add your own..."
              className="flex-1 bg-brand-offwhite border border-brand-black/8 rounded-xl px-3 py-2 text-sm font-medium text-brand-black placeholder-brand-black/25 focus:outline-none focus:border-brand-gold transition-colors"
            />
            <button
              onClick={addCustom}
              className="px-4 py-2 bg-brand-black text-brand-white text-xs font-bold rounded-xl"
            >
              Add
            </button>
          </div>
        </motion.div>

        {/* Section 3: Commitment */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="bg-brand-white rounded-2xl p-5 border border-brand-black/6"
        >
          <label className="block text-xs font-semibold tracking-widest text-brand-black/40 uppercase mb-3">
            03 — Commitment Level
          </label>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-brand-black/40">Exploring</span>
            <span className="text-2xl font-bold text-brand-gold">{commitment}</span>
            <span className="text-xs text-brand-black/40">All in</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={commitment}
            onChange={(e) => setCommitment(Number(e.target.value))}
            className="w-full accent-brand-gold"
          />
        </motion.div>

        {/* Section 4: Intention */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="bg-brand-white rounded-2xl p-5 border border-brand-black/6"
        >
          <label className="block text-xs font-semibold tracking-widest text-brand-black/40 uppercase mb-3">
            04 — Intentions Alignment
          </label>
          <p className="text-sm text-brand-black/50 mb-3">
            What are you most optimizing for right now?
          </p>
          <div className="flex flex-col gap-2">
            {INTENTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setIntention(opt.id)}
                className={`flex items-start gap-3 p-3 rounded-xl border text-left transition-all duration-150 ${
                  intention === opt.id
                    ? 'border-brand-gold bg-brand-gold/5'
                    : 'border-brand-black/8 bg-brand-offwhite'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border-2 shrink-0 mt-0.5 transition-all ${
                    intention === opt.id ? 'border-brand-gold bg-brand-gold' : 'border-brand-black/20'
                  }`}
                />
                <div>
                  <span className="text-sm font-semibold text-brand-black">{opt.label}</span>
                  <p className="text-xs text-brand-black/50 mt-0.5">{opt.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={!isValid}
          className={`w-full font-bold text-base rounded-2xl py-4 transition-all duration-200 ${
            isValid
              ? 'bg-brand-gold text-brand-white active:scale-95'
              : 'bg-brand-black/10 text-brand-black/30 cursor-not-allowed'
          }`}
        >
          Build My Matrix →
        </button>
      </div>
    </div>
  )
}
