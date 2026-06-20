import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const EVIDENCE_ITEMS = [
  {
    id: 1,
    type: 'photo',
    title: 'Subject First Sighted',
    content: 'Initial encounter documented. Subject displays remarkable composure and natural authority.',
    x: 15, y: 15,
    connections: [2, 3],
    color: '#c9a84c',
  },
  {
    id: 2,
    type: 'note',
    title: 'Character Assessment',
    content: 'Displays extraordinary intelligence paired with genuine humility. A combination rarely observed in field subjects.',
    x: 50, y: 10,
    connections: [4, 5],
    color: '#c9a84c',
  },
  {
    id: 3,
    type: 'newspaper',
    title: 'Background Investigation',
    content: '"An individual of remarkable depth" — classified field report, MI6 archives. All indicators suggest authenticity of character.',
    x: 80, y: 20,
    connections: [5],
    color: '#d4b963',
  },
  {
    id: 4,
    type: 'evidence',
    title: 'Behavioral Patterns',
    content: 'Consistent behavior across all observed scenarios. No variation in character under pressure — genuineness confirmed.',
    x: 25, y: 50,
    connections: [6],
    color: '#a07d2e',
  },
  {
    id: 5,
    type: 'note',
    title: 'Interpersonal Dynamics',
    content: 'Subject creates lasting positive impact on every individual encountered. Influence appears to be natural rather than calculated.',
    x: 60, y: 45,
    connections: [6, 7],
    color: '#c9a84c',
  },
  {
    id: 6,
    type: 'evidence',
    title: 'Timeline of Key Events',
    content: 'Every documented event reveals consistent growth, resilience, and unwavering moral direction. The timeline tells a story of remarkable character.',
    x: 40, y: 75,
    connections: [7],
    color: '#d4b963',
  },
  {
    id: 7,
    type: 'photo',
    title: 'Current Status',
    content: 'Subject continues to demonstrate exceptional qualities. Investigation deepening — Officer Banu requesting extended observation period.',
    x: 75, y: 70,
    connections: [],
    color: '#c9a84c',
  },
]

function EvidenceCard({ item, isSelected, onClick }) {
  const typeIcons = {
    photo: '📷',
    note: '📝',
    newspaper: '📰',
    evidence: '🔍',
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: item.id * 0.15, type: 'spring', stiffness: 200 }}
      className={`absolute cursor-pointer group z-10`}
      style={{ left: `${item.x}%`, top: `${item.y}%`, transform: 'translate(-50%, -50%)' }}
      onClick={() => onClick(item)}
      whileHover={{ scale: 1.1 }}
    >
      {/* Pin */}
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full z-20"
        style={{
          background: 'radial-gradient(circle at 35% 35%, #e74c3c, #8b0000)',
          boxShadow: '0 2px 8px rgba(139,0,0,0.5)',
        }}
      />

      {/* Card */}
      <div className={`w-36 md:w-48 p-3 md:p-4 transition-all duration-300 ${
        isSelected
          ? 'bg-[var(--color-gold)]/10 border-[var(--color-gold)]/50 shadow-[0_0_20px_rgba(201,168,76,0.2)]'
          : 'bg-[#1a1a1a]/90 border-[var(--color-gold)]/15 hover:border-[var(--color-gold)]/30'
      } border rounded-sm backdrop-blur-sm`}
        style={{ boxShadow: isSelected ? '0 0 30px rgba(201,168,76,0.15)' : '0 4px 20px rgba(0,0,0,0.4)' }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm">{typeIcons[item.type]}</span>
          <span className="text-[var(--color-gold)]/60 text-[10px] tracking-[2px] uppercase"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            {item.type}
          </span>
        </div>
        <h4 className="text-[var(--color-ivory)] text-xs md:text-sm font-semibold mb-1"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          {item.title}
        </h4>
        <p className="text-[var(--color-ivory)]/40 text-[10px] md:text-xs line-clamp-2"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          {item.content}
        </p>
      </div>
    </motion.div>
  )
}

function RedString({ from, to }) {
  const x1 = from.x
  const y1 = from.y
  const x2 = to.x
  const y2 = to.y

  return (
    <motion.line
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1, delay: Math.max(from.id, to.id) * 0.15 + 0.5 }}
      x1={`${x1}%`}
      y1={`${y1}%`}
      x2={`${x2}%`}
      y2={`${y2}%`}
      stroke="#8b0000"
      strokeWidth="1"
      strokeDasharray="4 4"
      opacity="0.5"
    />
  )
}

export default function Chapter3({ onComplete }) {
  const [selectedItem, setSelectedItem] = useState(null)
  const boardRef = useRef(null)

  return (
    <motion.div
      className="min-h-screen bg-[var(--color-dark)] flex flex-col items-center px-4 py-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Chapter header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-8"
      >
        <p className="text-[var(--color-gold)]/40 tracking-[8px] text-xs mb-2"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          CHAPTER III
        </p>
        <h1 className="text-2xl md:text-5xl text-[var(--color-gold)] tracking-[4px] md:tracking-[6px] glow-text"
          style={{ fontFamily: 'Cinzel, serif', fontWeight: 700 }}
        >
          CRIME SCENE RECONSTRUCTION
        </h1>
        <div className="victorian-divider">
          <span className="ornament">⬥</span>
        </div>
        <p className="text-[var(--color-ivory)]/30 text-sm tracking-[2px]"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Click on evidence to reveal findings
        </p>
      </motion.div>

      {/* Detective board */}
      <div
        ref={boardRef}
        className="w-full max-w-6xl relative bg-[#0d0a05] border border-[var(--color-gold)]/10 rounded-sm overflow-hidden"
        style={{
          minHeight: '600px',
          backgroundImage: `
            radial-gradient(ellipse at 30% 30%, rgba(201,168,76,0.02) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 70%, rgba(201,168,76,0.01) 0%, transparent 50%),
            url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23c9a84c' fill-opacity='0.02'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")
          `,
          boxShadow: 'inset 0 0 100px rgba(0,0,0,0.5)',
        }}
      >
        {/* Red strings (SVG connections) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
          {EVIDENCE_ITEMS.map(item =>
            item.connections.map(connId => {
              const target = EVIDENCE_ITEMS.find(e => e.id === connId)
              if (!target) return null
              return <RedString key={`${item.id}-${connId}`} from={item} to={target} />
            })
          )}
        </svg>

        {/* Evidence cards */}
        {EVIDENCE_ITEMS.map(item => (
          <EvidenceCard
            key={item.id}
            item={item}
            isSelected={selectedItem?.id === item.id}
            onClick={setSelectedItem}
          />
        ))}

        {/* Center label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none"
          style={{ zIndex: 0 }}
        >
          <p className="text-[var(--color-gold)]/10 text-6xl md:text-8xl tracking-[8px]"
            style={{ fontFamily: 'Cinzel, serif', fontWeight: 800 }}
          >
            SYED FARIS
          </p>
        </motion.div>
      </div>

      {/* Selected evidence detail panel */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="w-full max-w-2xl mt-8 p-6 bg-[#0f0f0f] border border-[var(--color-gold)]/20 rounded-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg text-[var(--color-gold)] tracking-[3px]"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {selectedItem.title}
              </h3>
              <button
                onClick={() => setSelectedItem(null)}
                className="text-[var(--color-ivory)]/30 hover:text-[var(--color-ivory)] text-xl transition-colors"
              >
                ✕
              </button>
            </div>
            <p className="text-[var(--color-ivory)]/70 leading-relaxed"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem' }}
            >
              {selectedItem.content}
            </p>
            <div className="mt-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-emerald-500/60 text-xs tracking-[2px]"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                VERIFIED EVIDENCE
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Proceed button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={onComplete}
        className="mt-12 px-8 py-3 border border-[var(--color-gold)]/30 text-[var(--color-gold)] tracking-[4px] text-sm
          hover:bg-[var(--color-gold)]/10 hover:border-[var(--color-gold)]/60 transition-all duration-500
          relative overflow-hidden group"
        style={{ fontFamily: 'Cinzel, serif' }}
      >
        <span className="relative z-10">PROCEED TO NETWORK</span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--color-gold)]/5 to-transparent
          translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      </motion.button>
    </motion.div>
  )
}
