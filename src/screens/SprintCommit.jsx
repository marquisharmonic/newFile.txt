import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const SPRINT_DAYS = [
  { day: 1, label: 'Mon', focus: 'Identify your primary target' },
  { day: 2, label: 'Tue', focus: 'Remove one blocker' },
  { day: 3, label: 'Wed', focus: 'Execute one key action' },
  { day: 4, label: 'Thu', focus: 'Reflect and recalibrate' },
  { day: 5, label: 'Fri', focus: 'Double down on what\'s working' },
  { day: 6, label: 'Sat', focus: 'Strategic review' },
  { day: 7, label: 'Sun', focus: 'Declare your first win' },
]

const FRAMEWORK_LABELS = {
  'identity-matrix': 'Identity Matrix',
  'destroyer-cqb': 'Destroyer + CQB',
  'neural-deploy': 'Neural Deploy',
}

export default function SprintCommit() {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const { selectedFramework } = state
  const fwLabel = FRAMEWORK_LABELS[selectedFramework] || 'Your Framework'

  const [committed, setCommitted] = useState(false)
  const [holding, setHolding] = useState(false)
  const [progress, setProgress] = useState(0)
  const holdTimer = useRef(null)
  const animFrame = useRef(null)
  const startTime = useRef(null)
  const HOLD_DURATION = 2000

  const startHold = () => {
    setHolding(true)
    startTime.current = Date.now()
    const tick = () => {
      const elapsed = Date.now() - startTime.current
      const pct = Math.min(elapsed / HOLD_DURATION, 1)
      setProgress(pct)
      if (pct < 1) {
        animFrame.current = requestAnimationFrame(tick)
      } else {
        setCommitted(true)
        setHolding(false)
      }
    }
    animFrame.current = requestAnimationFrame(tick)
  }

  const cancelHold = () => {
    if (!committed) {
      setHolding(false)
      setProgress(0)
      cancelAnimationFrame(animFrame.current)
    }
  }

  const handleEnter = () => {
    dispatch({ type: 'START_SPRINT' })
    navigate('/checkin')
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
            Phase 3 — Sprint Commitment
          </p>
          <h1 className="text-2xl font-bold text-brand-black tracking-tight leading-snug">
            7-Day Command Sprint
          </h1>
          <p className="text-sm text-brand-black/50 mt-1">
            You are now Commander in Chief of your execution.
          </p>
        </motion.div>
      </div>

      {/* Framework badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="mx-6 mb-5 bg-brand-black rounded-xl px-4 py-3 flex items-center gap-2"
      >
        <span className="text-brand-gold font-bold text-sm">▶</span>
        <span className="text-brand-white font-semibold text-sm">{fwLabel}</span>
        <span className="ml-auto text-brand-white/30 text-xs">Active</span>
      </motion.div>

      {/* 7-day grid */}
      <div className="px-6 mb-6">
        <div className="grid grid-cols-7 gap-1.5">
          {SPRINT_DAYS.map((d, i) => (
            <motion.div
              key={d.day}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="flex flex-col items-center"
            >
              <div className="w-full aspect-square rounded-xl bg-brand-white border border-brand-black/8 flex items-center justify-center">
                <span className="text-sm font-bold text-brand-black">{d.day}</span>
              </div>
              <span className="text-xs text-brand-black/35 mt-1 font-medium">{d.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Day previews */}
      <div className="px-6 mb-6 flex flex-col gap-2">
        {SPRINT_DAYS.slice(0, 3).map((d) => (
          <motion.div
            key={d.day}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + d.day * 0.06 }}
            className="flex items-center gap-3 bg-brand-white rounded-xl px-4 py-3 border border-brand-black/6"
          >
            <span className="text-xs font-bold text-brand-gold w-5">D{d.day}</span>
            <span className="text-sm font-medium text-brand-black/70">{d.focus}</span>
          </motion.div>
        ))}
        <p className="text-xs text-brand-black/35 text-center font-medium mt-1">
          + 4 more days unlocked after commitment
        </p>
      </div>

      {/* Commit button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="px-6 pb-8 mt-auto"
      >
        <AnimatePresence mode="wait">
          {!committed ? (
            <motion.div key="commit" exit={{ opacity: 0, scale: 0.95 }}>
              <div
                className={`w-full rounded-2xl overflow-hidden relative select-none ${
                  holding ? 'cursor-progress' : 'cursor-pointer'
                }`}
                onPointerDown={startHold}
                onPointerUp={cancelHold}
                onPointerLeave={cancelHold}
              >
                <div className="w-full bg-brand-black py-4 px-6 relative overflow-hidden">
                  {/* Fill bar */}
                  <motion.div
                    className="absolute inset-0 bg-brand-gold origin-left"
                    style={{ scaleX: progress }}
                  />
                  <span className="relative z-10 flex items-center justify-center gap-2 font-bold text-base text-brand-white">
                    {holding ? `Committing... ${Math.round(progress * 100)}%` : 'Hold to Commit — I Am in Command'}
                  </span>
                </div>
              </div>
              <p className="text-center text-xs text-brand-black/30 mt-2 font-medium">
                Hold the button to commit
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="committed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="w-14 h-14 rounded-full bg-brand-gold flex items-center justify-center">
                <span className="text-brand-white text-2xl font-bold">✓</span>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-brand-black tracking-tight">
                  You are now in command.
                </p>
                <p className="text-sm text-brand-black/50 mt-1">
                  Sprint initiated. Day 1 is now active.
                </p>
              </div>
              <button
                onClick={handleEnter}
                className="w-full bg-brand-gold text-brand-white font-bold text-base rounded-2xl py-4 active:scale-95 transition-transform"
              >
                Enter the Command Center →
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
