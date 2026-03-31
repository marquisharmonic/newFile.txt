import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { generateDailyPrompt } from '../lib/claude'

const DAILY_PROMPTS = {
  'identity-matrix': [
    'What did you do today that was uniquely, unapologetically you?',
    'Where did you show up as the person you\'re becoming — not the person you were?',
    'What decision today reflected your values, not your fears?',
    'Who did you serve today in a way only you could?',
    'What part of your identity got stronger today?',
    'What label did you release today that was holding you back?',
    'What did your best self do today that your old self wouldn\'t have?',
  ],
  'destroyer-cqb': [
    'What did you eliminate today that was costing you more than it was returning?',
    'What was your one precise move today — and did you execute it?',
    'What are you still holding that needs to go tomorrow?',
    'Where did you operate with surgical focus today?',
    'What distraction did you successfully ignore today?',
    'What would the Destroyer say to you about today\'s performance?',
    'What did you do today that moved the needle and nothing else?',
  ],
  'neural-deploy': [
    'What thought loop did you interrupt today?',
    'Where did you choose clarity over comfort today?',
    'What decision felt different — more grounded, less reactive?',
    'When did you catch your mind running the old program today?',
    'What did your strategic mind produce that your reactive mind couldn\'t?',
    'What pattern did you name today that lost its power over you?',
    'How did you execute from clarity rather than chaos today?',
  ],
}

const DEFAULT_PROMPTS = DAILY_PROMPTS['identity-matrix']

export default function DailyCheckin() {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const { sprintDays, selectedFramework } = state

  const completedDays = sprintDays.filter(Boolean).length
  const currentDay = Math.min(completedDays, 6)
  const todayAlreadyLogged = sprintDays[currentDay] !== null

  const fallbackPrompts = DAILY_PROMPTS[selectedFramework] || DEFAULT_PROMPTS
  const fallbackPrompt = fallbackPrompts[currentDay]

  const [win, setWin] = useState('')
  const [logged, setLogged] = useState(todayAlreadyLogged)
  const [todayPrompt, setTodayPrompt] = useState(fallbackPrompt)
  const [promptLoading, setPromptLoading] = useState(true)

  useEffect(() => {
    const { genesisBlock, matrixData } = state
    generateDailyPrompt({
      framework: selectedFramework,
      day: currentDay + 1,
      genesisBlock,
      skills: matrixData?.skills,
      intention: matrixData?.intention,
    })
      .then((text) => setTodayPrompt(text))
      .catch(() => setTodayPrompt(fallbackPrompt))
      .finally(() => setPromptLoading(false))
  }, [currentDay]) // eslint-disable-line react-hooks/exhaustive-deps

  const circumference = 2 * Math.PI * 24
  const strokeDashoffset = circumference - (circumference * (completedDays / 7))

  const handleLog = () => {
    dispatch({
      type: 'LOG_CHECKIN',
      payload: { day: currentDay, win: win.trim() || 'Day completed.' },
    })
    setLogged(true)
  }

  const handleReflect = () => navigate('/reflect')

  const allDone = completedDays >= 7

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
            Command Center
          </p>
          <h1 className="text-2xl font-bold text-brand-black tracking-tight">
            Day {currentDay + 1} Check-In
          </h1>
        </motion.div>
      </div>

      {/* Progress ring */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        className="flex items-center gap-4 px-6 mb-6"
      >
        <svg width="60" height="60" className="shrink-0">
          <circle cx="30" cy="30" r="24" fill="none" stroke="#1A1A1A" strokeWidth="2" opacity="0.08" />
          <circle
            cx="30" cy="30" r="24"
            fill="none"
            stroke="#D4A017"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transform: 'rotate(-90deg)', transformOrigin: '30px 30px', transition: 'stroke-dashoffset 0.6s ease' }}
          />
          <text x="30" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="Inter" fill="#1A1A1A">
            {completedDays}/7
          </text>
        </svg>
        <div>
          <p className="text-sm font-bold text-brand-black">
            {allDone ? 'Sprint complete.' : `${7 - completedDays} day${7 - completedDays !== 1 ? 's' : ''} remaining`}
          </p>
          <p className="text-xs text-brand-black/40 font-medium">
            {allDone ? 'Time to reflect.' : 'You\'re building momentum.'}
          </p>
        </div>
      </motion.div>

      {/* Today's question */}
      {!allDone && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mx-6 mb-5 bg-brand-white rounded-2xl p-5 border border-brand-black/6"
        >
          <div className="flex items-center gap-2 mb-2">
            <p className="text-xs font-semibold tracking-widest text-brand-gold uppercase">
              Today's question
            </p>
            {promptLoading && (
              <span className="w-3 h-3 rounded-full border-2 border-brand-gold border-t-transparent animate-spin" />
            )}
          </div>
          <p className={`text-base font-semibold text-brand-black leading-snug transition-opacity ${promptLoading ? 'opacity-40' : 'opacity-100'}`}>
            {todayPrompt}
          </p>
        </motion.div>
      )}

      {/* Log win */}
      {!allDone && !logged && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="px-6 mb-4"
        >
          <textarea
            value={win}
            onChange={(e) => setWin(e.target.value)}
            placeholder="Write your answer or today's win..."
            rows={4}
            className="w-full bg-brand-white border border-brand-black/8 rounded-xl p-4 text-sm font-medium text-brand-black placeholder-brand-black/25 resize-none focus:outline-none focus:border-brand-gold transition-colors"
          />
        </motion.div>
      )}

      {/* Logged state */}
      {logged && !allDone && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-6 mb-4 bg-brand-gold/10 border border-brand-gold/30 rounded-2xl p-4 flex items-center gap-3"
        >
          <span className="w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center shrink-0">
            <span className="text-brand-white font-bold text-sm">✓</span>
          </span>
          <div>
            <p className="text-sm font-bold text-brand-black">Day {currentDay + 1} logged.</p>
            <p className="text-xs text-brand-black/50">Come back tomorrow.</p>
          </div>
        </motion.div>
      )}

      {/* Actions */}
      <div className="px-6 pb-8 mt-auto flex flex-col gap-3">
        {!logged && !allDone && (
          <button
            onClick={handleLog}
            disabled={win.trim().length < 3}
            className={`w-full font-bold text-base rounded-2xl py-4 transition-all duration-200 ${
              win.trim().length >= 3
                ? 'bg-brand-gold text-brand-white active:scale-95'
                : 'bg-brand-black/10 text-brand-black/30 cursor-not-allowed'
            }`}
          >
            Log Today's Win →
          </button>
        )}
        {(allDone || logged) && (
          <button
            onClick={handleReflect}
            className="w-full bg-brand-black text-brand-white font-bold text-base rounded-2xl py-4 active:scale-95 transition-transform"
          >
            View My Results →
          </button>
        )}
      </div>
    </div>
  )
}
