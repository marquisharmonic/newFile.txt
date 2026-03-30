import { motion } from 'framer-motion'

const NODES = [
  {
    id: 'identity',
    label: ['IDENTITY', '"Who am I'],
    label2: 'in this world?"',
    cx: 160,
    cy: 72,
  },
  {
    id: 'activation',
    label: ['ACTIVATION +', 'ELIMINATION'],
    label2: '"Keep vs. Kill"',
    cx: 52,
    cy: 290,
  },
  {
    id: 'mind',
    label: ['MIND AS', 'MECHANISM'],
    label2: '"Who\'s in control?"',
    cx: 268,
    cy: 290,
  },
]

const CONNECTIONS = [
  { x1: 160, y1: 108, x2: 52, y2: 254 },
  { x1: 160, y1: 108, x2: 268, y2: 254 },
  { x1: 88,  y1: 290, x2: 232, y2: 290 },
]

export default function NeuralNetwork({ activatedNodes, onActivate }) {
  const allActivated = activatedNodes.length === NODES.length

  return (
    <div className="w-full flex justify-center">
      <svg
        viewBox="0 0 320 380"
        className="w-full"
        style={{ maxWidth: 320 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <style>{`
            .conn-line {
              stroke: #D4A017;
              stroke-width: 1.5;
              fill: none;
              stroke-dasharray: 180;
              stroke-dashoffset: 180;
              stroke-linecap: round;
              transition: stroke-dashoffset 0.8s ease;
            }
            .conn-line.active {
              stroke-dashoffset: 0;
              animation: synapseFlow 3s linear infinite;
            }
            .conn-pulse {
              stroke: #D4A017;
              stroke-width: 1;
              fill: none;
              stroke-dasharray: 8 12;
              opacity: 0.3;
              animation: synapseFlow 4s linear infinite;
            }
          `}</style>
        </defs>

        {/* Connection lines */}
        {CONNECTIONS.map((c, i) => {
          const isActive = allActivated
          return (
            <g key={i}>
              <line
                className={`conn-line${isActive ? ' active' : ''}`}
                x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2}
                strokeDasharray={180}
                strokeDashoffset={isActive ? 0 : 180}
                style={{
                  stroke: '#D4A017',
                  strokeWidth: 1.5,
                  fill: 'none',
                  strokeDasharray: 180,
                  strokeDashoffset: isActive ? 0 : 180,
                  strokeLinecap: 'round',
                  transition: 'stroke-dashoffset 1.2s ease',
                }}
              />
              <line
                x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2}
                style={{
                  stroke: '#D4A017',
                  strokeWidth: 1,
                  fill: 'none',
                  strokeDasharray: '6 14',
                  opacity: 0.2,
                  animation: 'synapseFlow 5s linear infinite',
                }}
              />
            </g>
          )
        })}

        {/* Nodes */}
        {NODES.map((node) => {
          const isActive = activatedNodes.includes(node.id)
          return (
            <motion.g
              key={node.id}
              onClick={() => onActivate(node.id)}
              style={{ cursor: 'pointer' }}
              whileTap={{ scale: 0.93 }}
              animate={isActive ? { scale: 1.06 } : { scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {/* Outer glow ring */}
              <motion.circle
                cx={node.cx}
                cy={node.cy}
                r={44}
                fill="none"
                stroke="#D4A017"
                strokeWidth={1}
                animate={isActive ? { opacity: [0.3, 0.7, 0.3] } : { opacity: 0.15 }}
                transition={isActive ? { duration: 2, repeat: Infinity } : {}}
              />
              {/* Main circle */}
              <motion.circle
                cx={node.cx}
                cy={node.cy}
                r={38}
                fill={isActive ? '#D4A017' : '#FFFFFF'}
                stroke="#D4A017"
                strokeWidth={2}
                animate={{
                  fill: isActive ? '#D4A017' : '#FFFFFF',
                  stroke: isActive ? '#D4A017' : '#D4A017',
                  strokeOpacity: isActive ? 1 : 0.5,
                }}
                transition={{ duration: 0.35 }}
                style={{ filter: isActive ? 'drop-shadow(0 0 8px rgba(212,160,23,0.4))' : 'none' }}
              />
              {/* Label lines */}
              <text
                x={node.cx}
                y={node.cy - 8}
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="Inter, sans-serif"
                letterSpacing="0.08em"
                fill={isActive ? '#1A1A1A' : '#1A1A1A'}
                style={{ userSelect: 'none' }}
              >
                {node.label[0]}
              </text>
              <text
                x={node.cx}
                y={node.cy + 4}
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="Inter, sans-serif"
                letterSpacing="0.08em"
                fill={isActive ? '#1A1A1A' : '#1A1A1A'}
                style={{ userSelect: 'none' }}
              >
                {node.label[1]}
              </text>
              {/* Subtitle */}
              <text
                x={node.cx}
                y={node.cy + 16}
                textAnchor="middle"
                fontSize="6.5"
                fontWeight="400"
                fontFamily="Inter, sans-serif"
                fill={isActive ? '#4A3000' : '#888888'}
                style={{ userSelect: 'none' }}
              >
                {node.label2}
              </text>
              {/* Active checkmark */}
              {isActive && (
                <motion.text
                  x={node.cx + 28}
                  y={node.cy - 24}
                  fontSize="12"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  ✓
                </motion.text>
              )}
            </motion.g>
          )
        })}
      </svg>
    </div>
  )
}
