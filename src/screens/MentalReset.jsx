import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'
import { useApp } from '../context/AppContext'
import { validateGenesisBlock } from '../lib/claude'

const CONTENT = {
  identity: {
    crisis: "You're not confused about what to do. You're unsure who you are while doing it.",
    prompt: "The world moved. AI rewrote the rules. Web3 redefined ownership. And you're still carrying an identity built for a version of the world that no longer exists.",
    steps: [
      { title: 'Ground', text: 'Take 4 slow breaths. Breathe in for 4 counts. Hold for 4. Out for 4. You are here. You are present. This is the starting line.' },
      { title: 'Name it', text: 'Say this out loud: "I have been operating from an old identity. That version of me served its purpose. I am ready to update."' },
      { title: 'Release', text: 'Think of one label you\'ve been carrying that no longer fits. A title. A role. A story. Let it exist without owning you.' },
    ],
    reflection: 'Who are you right now — not who you were, not who you\'re becoming — but who you are in this exact moment of transition?',
  },
  activation: {
    crisis: "You're doing too much. The problem isn't a lack of ideas — it's a lack of elimination.",
    prompt: "You have a Destroyer inside you and a Builder inside you. Right now, the Builder is buried under the weight of everything the Destroyer hasn't killed yet.",
    steps: [
      { title: 'Ground', text: 'Take 4 slow breaths. Breathe in for 4 counts. Hold for 4. Out for 4. Let your body signal that it\'s safe to make decisions here.' },
      { title: 'The Destroyer speaks', text: 'What is costing you more energy than it\'s returning? Not what you should cut — what do you already know needs to go? Name it.' },
      { title: 'CQB ready', text: 'Close-quarters battle means precision at close range. Your next move is not about scale. It\'s about surgical action. What is your one move this week?' },
    ],
    reflection: 'If you kept only 3 things from your current workload, what would they be — and why are they not already your entire focus?',
  },
  mind: {
    crisis: "Your mind is producing thoughts faster than you can direct them. The mechanism is running you.",
    prompt: "High performers don't have quieter minds. They have trained minds. The goal isn't to stop the noise — it's to become the one choosing what to amplify.",
    steps: [
      { title: 'Ground', text: 'Take 4 slow breaths. Breathe in for 4 counts. Hold for 4. Out for 4. Feel the boundary between your thoughts and the observer of your thoughts.' },
      { title: 'Observer position', text: 'Watch one thought without engaging it. Let it pass like a notification you didn\'t open. You are not the thought. You are the one who noticed it.' },
      { title: 'Reprogram', text: 'Identify one recurring thought pattern that creates paralysis. Not the thought itself — the loop. Name the loop. Loops can\'t survive being named.' },
    ],
    reflection: 'What is the one thought pattern that, if interrupted, would change the trajectory of your next 90 days?',
  },
}

const DEFAULT_PATH = 'identity'

const stepVariants = {
  enter: { opacity: 0, x: 30 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -30 },
}

export default function MentalReset() {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const path = state.diagnosisPath || DEFAULT_PATH
  const content = CONTENT[path]

  const [stage, setStage] = useState(0)
  // stage 0: crisis + prompt
  // stage 1: step 1
  // stage 2: step 2
  // stage 3: step 3
  // stage 4: reflection + genesis block
  const [genesis, setGenesis] = useState('')
  const [claudeInsight, setClaudeInsight] = useState('')
  const [claudeLoading, setClaudeLoading] = useState(false)

  const totalSteps = 5
  const currentStep = stage + 1

  const pathLabels = {
    identity: 'Identity',
    activation: 'Activation + Elimination',
    mind: 'Mind as Mechanism',
  }

  const handleNext = () => {
    if (stage < 4) setStage(stage + 1)
  }

  const handleComplete = async () => {
    dispatch({ type: 'SET_GENESIS_BLOCK', payload: genesis })
    dispatch({ type: 'SET_PHASE', payload: 'matrix' })

    // Get Claude validation before navigating
    setClaudeLoading(true)
    try {
      const insight = await validateGenesisBlock({ genesisBlock: genesis, diagnosisPath: path })
      setClaudeInsight(insight)
      setClaudeLoading(false)
      // Auto-navigate after 3.5s so user can read the insight
      setTimeout(() => navigate('/matrix'), 3500)
    } catch {
      // Fallback: navigate immediately if API fails
      navigate('/matrix')
    }
  }

  return (
    <div className="portal-container bg-brand-white">
      <ProgressBar step={currentStep} total={totalSteps} label="Mental Reset" />

      <div className="flex-1 flex flex-col px-6 pb-8 pt-4">
        {/* Path label */}
        <p className="text-xs font-semibold tracking-widest text-brand-gold uppercase mb-4">
          Node: {pathLabels[path]}
        </p>

        <AnimatePresence mode="wait">
          {stage === 0 && (
            <motion.div
              key="crisis"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35 }}
              className="flex-1 flex flex-col"
            >
              <h2 className="text-2xl font-bold text-brand-black tracking-tight leading-snug mb-5">
                {content.crisis}
              </h2>
              <p className="text-base text-brand-black/60 leading-relaxed font-medium flex-1">
                {content.prompt}
              </p>
              <button
                onClick={handleNext}
                className="w-full bg-brand-black text-brand-white font-bold text-base rounded-2xl py-4 mt-8 active:scale-95 transition-transform"
              >
                I see it. Continue →
              </button>
            </motion.div>
          )}

          {stage >= 1 && stage <= 3 && (
            <motion.div
              key={`step-${stage}`}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35 }}
              className="flex-1 flex flex-col"
            >
              <div className="flex items-center gap-2 mb-6">
                <span className="w-7 h-7 rounded-full bg-brand-gold flex items-center justify-center text-brand-white text-xs font-bold shrink-0">
                  {stage}
                </span>
                <h2 className="text-xl font-bold text-brand-black tracking-tight">
                  {content.steps[stage - 1].title}
                </h2>
              </div>
              <p className="text-base text-brand-black/70 leading-relaxed font-medium flex-1">
                {content.steps[stage - 1].text}
              </p>
              <button
                onClick={handleNext}
                className="w-full bg-brand-black text-brand-white font-bold text-base rounded-2xl py-4 mt-8 active:scale-95 transition-transform"
              >
                Done. Next →
              </button>
            </motion.div>
          )}

          {stage === 4 && !claudeInsight && (
            <motion.div
              key="genesis"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35 }}
              className="flex-1 flex flex-col"
            >
              <div className="mb-5">
                <span className="text-xs font-semibold tracking-widest text-brand-gold uppercase">
                  Genesis Block
                </span>
                <h2 className="text-xl font-bold text-brand-black tracking-tight leading-snug mt-1">
                  {content.reflection}
                </h2>
              </div>
              <textarea
                value={genesis}
                onChange={(e) => setGenesis(e.target.value)}
                placeholder="Write freely. This is only for you."
                rows={6}
                className="w-full bg-brand-offwhite border border-brand-black/10 rounded-xl p-4 text-sm font-medium text-brand-black placeholder-brand-black/25 resize-none focus:outline-none focus:border-brand-gold transition-colors leading-relaxed flex-1"
                style={{ minHeight: 140 }}
              />
              <p className="text-xs text-brand-black/35 mt-2 font-medium">
                Defense patterns cleared. Your Genesis Block is locked in.
              </p>
              <button
                onClick={handleComplete}
                disabled={genesis.trim().length < 10 || claudeLoading}
                className={`w-full font-bold text-base rounded-2xl py-4 mt-6 transition-all duration-200 ${
                  genesis.trim().length >= 10 && !claudeLoading
                    ? 'bg-brand-gold text-brand-white active:scale-95'
                    : 'bg-brand-black/10 text-brand-black/30 cursor-not-allowed'
                }`}
              >
                {claudeLoading ? 'Reading your block…' : 'Lock In My Genesis Block →'}
              </button>
            </motion.div>
          )}

          {claudeInsight && (
            <motion.div
              key="insight"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4 }}
              className="flex-1 flex flex-col items-center justify-center text-center gap-6"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                className="w-14 h-14 rounded-full bg-brand-gold flex items-center justify-center"
              >
                <span className="text-brand-white text-2xl font-bold">✓</span>
              </motion.div>
              <div>
                <p className="text-xs font-semibold tracking-widest text-brand-gold uppercase mb-3">
                  Marquis sees this
                </p>
                <p className="text-base font-semibold text-brand-black leading-relaxed">
                  {claudeInsight}
                </p>
              </div>
              <p className="text-xs text-brand-black/35 font-medium">
                Entering Phase 2…
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
