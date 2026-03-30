export default function NeuralBackground() {
  return (
    <svg
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <style>{`
          .nb-path { fill: none; stroke-linecap: round; }
          .nb-gold { stroke: #D4A017; }
          .nb-red  { stroke: #C62828; }
          .nb-p1 { stroke-dasharray: 220; animation: synapseFlow 5s linear infinite; opacity: 0.10; }
          .nb-p2 { stroke-dasharray: 180; animation: synapseFlow 7s linear infinite 1.5s; opacity: 0.08; }
          .nb-p3 { stroke-dasharray: 260; animation: synapseFlow 6s linear infinite 3s; opacity: 0.09; }
          .nb-p4 { stroke-dasharray: 150; animation: synapseFlow 8s linear infinite 0.5s; opacity: 0.07; }
          .nb-p5 { stroke-dasharray: 300; animation: synapseFlow 9s linear infinite 2s; opacity: 0.06; }
          .nb-p6 { stroke-dasharray: 200; animation: synapseFlow 6.5s linear infinite 4s; opacity: 0.08; }
          .nb-dot { animation: neuralPulse 3s ease-in-out infinite; }
          .nb-dot2 { animation: neuralPulse 4s ease-in-out infinite 1s; }
          .nb-dot3 { animation: neuralPulse 3.5s ease-in-out infinite 2s; }
        `}</style>
      </defs>

      {/* Synaptic paths */}
      <path className="nb-path nb-gold nb-p1" strokeWidth="1.5"
        d="M 60 80 C 120 140, 200 160, 380 120" />
      <path className="nb-path nb-gold nb-p2" strokeWidth="1"
        d="M 320 200 C 260 280, 180 300, 40 340" />
      <path className="nb-path nb-red nb-p3" strokeWidth="1.5"
        d="M 80 400 C 160 320, 280 280, 420 200" />
      <path className="nb-path nb-gold nb-p4" strokeWidth="1"
        d="M 400 60 C 340 120, 200 100, 100 200" />
      <path className="nb-path nb-red nb-p5" strokeWidth="1"
        d="M 20 180 C 80 240, 160 260, 300 320" />
      <path className="nb-path nb-gold nb-p6" strokeWidth="1.5"
        d="M 200 500 C 240 420, 320 380, 460 300" />

      {/* Node dots */}
      <circle className="nb-dot" cx="60" cy="80" r="3" fill="#D4A017" opacity="0.25" />
      <circle className="nb-dot2" cx="380" cy="120" r="3" fill="#D4A017" opacity="0.20" />
      <circle className="nb-dot3" cx="420" cy="200" r="3" fill="#C62828" opacity="0.20" />
      <circle className="nb-dot" cx="40" cy="340" r="2.5" fill="#D4A017" opacity="0.18" />
      <circle className="nb-dot2" cx="300" cy="320" r="2.5" fill="#C62828" opacity="0.15" />
    </svg>
  )
}
