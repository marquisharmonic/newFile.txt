import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import NeuralNetwork from '../components/NeuralNetwork'
import { useApp } from '../context/AppContext'

export default function PreDiagnosis() {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const { activatedNodes } = state
  const allActivated = activatedNodes.length === 3

  const handleActivate = (nodeId) => {
    dispatch({ type: 'ACTIVATE_NODE', payload: nodeId })
    // Set the diagnosis path to the first node activated (primary path)
    if (activatedNodes.length === 0) {
      dispatch({ type: 'SET_DIAGNOSIS_PATH', payload: nodeId })
    }
  }

  return (
    <div className="portal-container bg-brand-offwhite">
      {/* Header */}
      <div className="px-6 pt-6 pb-2">
        <button
          onClick={() => navigate('/')}
          className="text-xs font-medium text-brand-black/40 flex items-center gap-1 mb-6"
        >
          ← Back
        </button>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs font-semibold tracking-widest text-brand-gold uppercase mb-2">
            Phase 1 — Mental Reset
          </p>
          <h1 className="text-3xl font-bold text-brand-black tracking-tighter leading-tight mb-2">
            Activate Your Nodes
          </h1>
          <p className="text-sm text-brand-black/50 font-medium leading-relaxed">
            Tap each node below. These are the three areas where executives lose momentum.
          </p>
        </motion.div>
      </div>

      {/* Neural network */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="px-4 py-2 flex-1"
      >
        <NeuralNetwork
          activatedNodes={activatedNodes}
          onActivate={handleActivate}
        />
      </motion.div>

      {/* Status */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="px-6 pb-2"
      >
        <div className="flex items-center justify-center gap-2 mb-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i < activatedNodes.length
                  ? 'bg-brand-gold scale-110'
                  : 'bg-brand-black/15'
              }`}
            />
          ))}
        </div>
        <p className="text-center text-xs text-brand-black/40 font-medium">
          {activatedNodes.length === 0 && 'Tap a node to begin'}
          {activatedNodes.length === 1 && '1 of 3 nodes activated'}
          {activatedNodes.length === 2 && '2 of 3 nodes activated'}
          {activatedNodes.length === 3 && 'All nodes active — you\'re ready'}
        </p>
      </motion.div>

      {/* CTA */}
      <div className="px-6 pb-8 pt-4">
        <motion.button
          onClick={() => navigate('/reset')}
          disabled={!allActivated}
          animate={allActivated ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 4 }}
          transition={{ duration: 0.3 }}
          className={`w-full font-bold text-base rounded-2xl py-4 px-6 tracking-tight transition-all duration-200 ${
            allActivated
              ? 'bg-brand-gold text-brand-white shadow-sm active:scale-95'
              : 'bg-brand-black/10 text-brand-black/30 cursor-not-allowed'
          }`}
        >
          Enter the Portal →
        </motion.button>
      </div>
    </div>
  )
}
