import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NETWORK_NODES = [
  {
    id: 'center',
    label: 'SYED FARIS',
    x: 50, y: 50,
    isCenter: true,
    details: 'Central subject of investigation #221B. All intelligence paths converge here.',
  },
  {
    id: 'hobbies',
    label: 'Hobbies',
    x: 25, y: 20,
    icon: '🎯',
    items: ['Reading & Literature', 'Strategic Games', 'Exploring New Ideas', 'Creative Problem Solving', 'Intellectual Discussions'],
  },
  {
    id: 'skills',
    label: 'Skills',
    x: 75, y: 20,
    icon: '⚡',
    items: ['Analytical Reasoning', 'Leadership', 'Communication Mastery', 'Adaptability', 'Strategic Thinking'],
  },
  {
    id: 'dreams',
    label: 'Dreams',
    x: 15, y: 50,
    icon: '✨',
    items: ['Making a Meaningful Impact', 'Building Something Lasting', 'Inspiring Others', 'Continuous Growth', 'Creating Positive Change'],
  },
  {
    id: 'goals',
    label: 'Goals',
    x: 85, y: 50,
    icon: '🏆',
    items: ['Excellence in Every Endeavor', 'Building Strong Foundations', 'Achieving Mastery', 'Supporting Growth in Others', 'Leaving a Legacy of Integrity'],
  },
  {
    id: 'interests',
    label: 'Interests',
    x: 25, y: 80,
    icon: '🔎',
    items: ['Human Psychology', 'World History', 'Innovation & Technology', 'Philosophy', 'Cultural Understanding'],
  },
  {
    id: 'achievements',
    label: 'Achievements',
    x: 75, y: 80,
    icon: '🌟',
    items: ['Exceptional Academic Record', 'Recognized Leadership', 'Consistent Excellence', 'Positive Community Impact', 'Personal Integrity Awards'],
  },
  {
    id: 'moments',
    label: 'Memorable Moments',
    x: 50, y: 90,
    icon: '💫',
    items: ['Every Challenge Overcome', 'Connections Made Along the Way', 'Milestones of Growth', 'Moments of Clarity', 'Times of Profound Impact'],
  },
]

function NetworkNode({ node, isSelected, onClick, isHovered, onHover }) {
  const isCenter = node.isCenter

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: isCenter ? 0 : 0.3 + Math.random() * 0.5, type: 'spring' }}
      className="absolute cursor-pointer"
      style={{
        left: `${node.x}%`,
        top: `${node.y}%`,
        transform: 'translate(-50%, -50%)',
        zIndex: isSelected || isHovered ? 20 : 10,
      }}
      onClick={() => onClick(node)}
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
    >
      <motion.div
        whileHover={{ scale: 1.15 }}
        className={`relative flex flex-col items-center ${isCenter ? 'gap-2' : 'gap-1'}`}
      >
        {/* Glow ring */}
        {(isSelected || isHovered) && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.1, 0.3] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute rounded-full"
            style={{
              width: isCenter ? 140 : 100,
              height: isCenter ? 140 : 100,
              background: `radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)`,
            }}
          />
        )}

        {/* Node circle */}
        <div
          className={`rounded-full flex items-center justify-center transition-all duration-300 ${
            isCenter
              ? 'w-20 h-20 md:w-24 md:h-24 border-2 border-[var(--color-gold)] bg-[var(--color-gold)]/10'
              : isSelected
              ? 'w-14 h-14 md:w-16 md:h-16 border-2 border-[var(--color-gold)] bg-[var(--color-gold)]/15'
              : 'w-12 h-12 md:w-14 md:h-14 border border-[var(--color-gold)]/30 bg-[var(--color-dark-surface)]/80'
          }`}
          style={{
            boxShadow: isCenter
              ? '0 0 30px rgba(201,168,76,0.2), 0 0 60px rgba(201,168,76,0.05)'
              : isSelected
              ? '0 0 20px rgba(201,168,76,0.15)'
              : '0 4px 20px rgba(0,0,0,0.3)',
          }}
        >
          {isCenter ? (
            <span className="text-[var(--color-gold)] text-lg" style={{ fontFamily: 'Cinzel, serif', fontWeight: 700 }}>
              SF
            </span>
          ) : (
            <span className="text-lg md:text-xl">{node.icon}</span>
          )}
        </div>

        {/* Label */}
        <span
          className={`text-center whitespace-nowrap transition-colors ${
            isCenter
              ? 'text-[var(--color-gold)] text-sm md:text-base tracking-[3px] font-semibold'
              : 'text-[var(--color-ivory)]/60 text-[10px] md:text-xs tracking-[2px]'
          }`}
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          {node.label}
        </span>
      </motion.div>
    </motion.div>
  )
}

export default function Chapter4({ onComplete }) {
  const [selectedNode, setSelectedNode] = useState(null)
  const [hoveredNode, setHoveredNode] = useState(null)
  const containerRef = useRef(null)

  const centerNode = NETWORK_NODES.find(n => n.isCenter)
  const outerNodes = NETWORK_NODES.filter(n => !n.isCenter)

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
          CHAPTER IV
        </p>
        <h1 className="text-2xl md:text-5xl text-[var(--color-gold)] tracking-[4px] md:tracking-[6px] glow-text"
          style={{ fontFamily: 'Cinzel, serif', fontWeight: 700 }}
        >
          THE INTELLIGENCE NETWORK
        </h1>
        <div className="victorian-divider">
          <span className="ornament">⬥</span>
        </div>
        <p className="text-[var(--color-ivory)]/30 text-sm tracking-[2px]"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Hover and click nodes to explore connections
        </p>
      </motion.div>

      {/* Network map */}
      <div
        ref={containerRef}
        className="w-full max-w-5xl relative"
        style={{ minHeight: '550px' }}
      >
        {/* Connection lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
          {outerNodes.map(node => (
            <motion.line
              key={node.id}
              initial={{ opacity: 0 }}
              animate={{
                opacity: hoveredNode === node.id || selectedNode?.id === node.id ? 0.5 : 0.1,
              }}
              transition={{ duration: 0.3 }}
              x1={`${centerNode.x}%`}
              y1={`${centerNode.y}%`}
              x2={`${node.x}%`}
              y2={`${node.y}%`}
              stroke="#c9a84c"
              strokeWidth="1"
              strokeDasharray={hoveredNode === node.id ? '0' : '4 8'}
            />
          ))}
          {/* Animated pulse along lines for hovered node */}
          {hoveredNode && (() => {
            const node = NETWORK_NODES.find(n => n.id === hoveredNode)
            if (!node || node.isCenter) return null
            return (
              <motion.circle
                r="3"
                fill="#c9a84c"
                opacity="0.6"
                animate={{
                  cx: [`${centerNode.x}%`, `${node.x}%`],
                  cy: [`${centerNode.y}%`, `${node.y}%`],
                }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              />
            )
          })()}
        </svg>

        {/* Nodes */}
        {NETWORK_NODES.map(node => (
          <NetworkNode
            key={node.id}
            node={node}
            isSelected={selectedNode?.id === node.id}
            onClick={setSelectedNode}
            isHovered={hoveredNode === node.id}
            onHover={setHoveredNode}
          />
        ))}
      </div>

      {/* Selected node detail panel */}
      <AnimatePresence>
        {selectedNode && !selectedNode.isCenter && (
          <motion.div
            initial={{ opacity: 0, y: 20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: 20, height: 0 }}
            className="w-full max-w-2xl mt-8 overflow-hidden"
          >
            <div className="p-6 bg-[#0f0f0f] border border-[var(--color-gold)]/20 rounded-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{selectedNode.icon}</span>
                  <h3 className="text-lg text-[var(--color-gold)] tracking-[3px]"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    {selectedNode.label}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedNode(null)}
                  className="text-[var(--color-ivory)]/30 hover:text-[var(--color-ivory)] text-xl transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="space-y-3">
                {selectedNode.items?.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 py-2 border-b border-[var(--color-gold)]/5"
                  >
                    <span className="text-[var(--color-gold)]/30">▸</span>
                    <span className="text-[var(--color-ivory)]/70 text-sm md:text-base"
                      style={{ fontFamily: 'Cormorant Garamond, serif' }}
                    >
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Proceed button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={onComplete}
        className="mt-12 px-8 py-3 border border-[var(--color-gold)]/30 text-[var(--color-gold)] tracking-[4px] text-sm
          hover:bg-[var(--color-gold)]/10 hover:border-[var(--color-gold)]/60 transition-all duration-500
          relative overflow-hidden group"
        style={{ fontFamily: 'Cinzel, serif' }}
      >
        <span className="relative z-10">PROCEED TO NOTES</span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--color-gold)]/5 to-transparent
          translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      </motion.button>
    </motion.div>
  )
}
