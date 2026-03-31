import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import MatrixCell from '../components/MatrixCell'
import { useApp } from '../context/AppContext'
import { generateMatrixBridge } from '../lib/claude'

const FRAMEWORK_MAP = {
  income: {
    identity: 'Destroyer + CQB',
    activation: 'Destroyer + CQB',
    mind: 'Neural Deploy',
  },
  impact: {
    identity: 'Identity Matrix',
    activation: 'Destroyer + CQB',
    mind: 'Identity Matrix',
  },
  identity: {
    identity: 'Identity Matrix',
    activation: 'Neural Deploy',
    mind: 'Identity Matrix',
  },
}

export default function MatrixResults() {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const { matrixData, diagnosisPath, genesisBlock } = state
  const { skills, background, commitment, intention } = matrixData

  const [bridgeStatement, setBridgeStatement] = useState('')
  const [bridgeLoading, setBridgeLoading] = useState(true)

  useEffect(() => {
    generateMatrixBridge({ skills, background, commitment, intention, diagnosisPath })
      .then((text) => setBridgeStatement(text))
      .catch(() => setBridgeStatement('Here\'s who you are. Now here\'s your tool.'))
      .finally(() => setBridgeLoading(false))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const recommendedFramework =
    FRAMEWORK_MAP[intention]?.[diagnosisPath || 'identity'] || 'Identity Matrix'

  const commitmentLabel =
    commitment >= 8 ? 'High commitment' :
    commitment >= 5 ? 'Moderate commitment' : 'Building commitment'

  const intentionLabels = {
    income: 'Revenue optimization',
    impact: 'Legacy building',
    identity: 'Identity alignment',
  }

  const handleNext = () => {
    dispatch({ type: 'SET_PHASE', payload: 'command' })
    navigate('/framework')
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
            Phase 2 — Results
          </p>
          <h1 className="text-2xl font-bold text-brand-black tracking-tight leading-snug">
            Here's who you are.
          </h1>
        </motion.div>
      </div>

      {/* 2x2 Matrix */}
      <div className="px-6 pb-4">
        <div className="grid grid-cols-2 gap-3">
          <MatrixCell
            title="Core Skill"
            value={skills.length > 60 ? skills.slice(0, 57) + '…' : skills}
            variant="dark"
            delay={0.1}
          />
          <MatrixCell
            title="Domain"
            value={background.slice(0, 3).join(', ') + (background.length > 3 ? ` +${background.length - 3}` : '')}
            variant="light"
            delay={0.2}
          />
          <MatrixCell
            title="Drive Level"
            value={commitmentLabel}
            variant="light"
            delay={0.3}
          />
          <MatrixCell
            title="Optimizing For"
            value={intentionLabels[intention] || '—'}
            variant="dark"
            delay={0.4}
          />
        </div>
      </div>

      {/* Genesis Block preview */}
      {genesisBlock && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mx-6 mb-4 bg-brand-white rounded-xl p-4 border-l-4 border-brand-gold"
        >
          <p className="text-xs font-semibold tracking-widest text-brand-gold uppercase mb-1">
            Genesis Block
          </p>
          <p className="text-sm text-brand-black/70 leading-relaxed font-medium line-clamp-3">
            {genesisBlock}
          </p>
        </motion.div>
      )}

      {/* Claude bridge statement */}
      {bridgeStatement && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mx-6 mb-2 bg-brand-offwhite rounded-xl px-4 py-3"
        >
          <p className="text-sm font-medium text-brand-black/70 leading-relaxed italic">
            {bridgeStatement}
          </p>
        </motion.div>
      )}

      {/* Bridge divider + framework */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: bridgeLoading ? 0.4 : 1 }}
        transition={{ delay: 0.55 }}
        className="px-6 pb-4"
      >
        <div className="flex items-center gap-3 my-2">
          <div className="flex-1 h-px bg-brand-gold/30" />
          <span className="text-xs font-semibold text-brand-black/40 uppercase tracking-widest">
            Your Tool
          </span>
          <div className="flex-1 h-px bg-brand-gold/30" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.65, type: 'spring', stiffness: 260, damping: 20 }}
          className="bg-brand-black rounded-2xl p-5 text-center mt-3"
        >
          <p className="text-xs font-semibold tracking-widest text-brand-gold uppercase mb-2">
            Recommended Framework
          </p>
          <p className="text-2xl font-bold text-brand-white tracking-tight">
            {recommendedFramework}
          </p>
          <p className="text-xs text-brand-white/40 mt-2 font-medium">
            Matched to your matrix profile
          </p>
        </motion.div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="px-6 pb-8 pt-2"
      >
        <button
          onClick={handleNext}
          className="w-full bg-brand-gold text-brand-white font-bold text-base rounded-2xl py-4 active:scale-95 transition-transform"
        >
          Select My Framework →
        </button>
      </motion.div>
    </div>
  )
}
