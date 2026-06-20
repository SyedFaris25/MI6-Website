import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function TransitionSequence({ onComplete }) {
  const [stage, setStage] = useState(0)
  // 0 = London streets, 1 = newspapers flying, 2 = case file reveal

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 3000),
      setTimeout(() => setStage(2), 6000),
      setTimeout(onComplete, 10000),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 bg-black overflow-hidden"
      style={{ zIndex: 50 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
    >
      {/* London streets background */}
      <div className="absolute inset-0">
        {/* Victorian building silhouettes */}
        <svg className="absolute bottom-0 w-full h-2/3 opacity-20" viewBox="0 0 1440 600" preserveAspectRatio="none">
          <defs>
            <linearGradient id="buildingGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Building silhouettes */}
          <rect x="50" y="200" width="100" height="400" fill="url(#buildingGrad)" />
          <rect x="50" y="180" width="100" height="20" fill="rgba(201,168,76,0.2)" />
          <rect x="200" y="150" width="120" height="450" fill="url(#buildingGrad)" />
          <rect x="370" y="250" width="80" height="350" fill="url(#buildingGrad)" />
          <rect x="500" y="100" width="90" height="500" fill="url(#buildingGrad)" />
          {/* Clock tower */}
          <rect x="700" y="50" width="60" height="550" fill="url(#buildingGrad)" />
          <polygon points="700,50 730,0 760,50" fill="rgba(201,168,76,0.15)" />
          <circle cx="730" cy="80" r="15" fill="none" stroke="rgba(201,168,76,0.3)" strokeWidth="2" />
          <rect x="850" y="200" width="110" height="400" fill="url(#buildingGrad)" />
          <rect x="1010" y="160" width="130" height="440" fill="url(#buildingGrad)" />
          <rect x="1190" y="220" width="100" height="380" fill="url(#buildingGrad)" />
          <rect x="1340" y="180" width="100" height="420" fill="url(#buildingGrad)" />
          {/* Windows (small rectangles) */}
          {Array.from({ length: 20 }, (_, i) => {
            const x = 60 + Math.random() * 1300
            const y = 200 + Math.random() * 300
            return (
              <rect key={i} x={x} y={y} width="8" height="12" fill="rgba(201,168,76,0.2)"
                style={{ animation: `flicker ${2 + Math.random() * 3}s ease-in-out infinite` }}
              />
            )
          })}
        </svg>

        {/* Gas lamps */}
        {[15, 35, 55, 75, 90].map((pos, i) => (
          <motion.div
            key={i}
            className="absolute bottom-[30%]"
            style={{ left: `${pos}%` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="w-2 h-2 rounded-full bg-[var(--color-gold)]"
              style={{ boxShadow: '0 0 20px 8px rgba(201,168,76,0.3), 0 0 60px 20px rgba(201,168,76,0.1)' }}
            />
            <div className="w-px h-16 bg-gradient-to-b from-[var(--color-gold)]/30 to-transparent mx-auto" />
          </motion.div>
        ))}
      </div>

      {/* Flying newspaper pages */}
      <AnimatePresence>
        {stage >= 1 && (
          <>
            {Array.from({ length: 6 }, (_, i) => (
              <motion.div
                key={`paper-${i}`}
                initial={{
                  x: -200,
                  y: 200 + Math.random() * 300,
                  rotate: -30 + Math.random() * 60,
                  opacity: 0,
                }}
                animate={{
                  x: [null, window.innerWidth / 2 - 100 + Math.random() * 200, window.innerWidth + 200],
                  y: [null, 100 + Math.random() * 400, -200],
                  rotate: [null, Math.random() * 360, Math.random() * 720],
                  opacity: [0, 0.6, 0],
                }}
                transition={{
                  duration: 4 + i * 0.5,
                  delay: i * 0.3,
                  ease: 'easeInOut',
                }}
                className="absolute z-10"
              >
                <div className="w-24 h-32 md:w-32 md:h-40 bg-[var(--color-parchment)]/10 border border-[var(--color-gold)]/10 rounded-sm p-2"
                  style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
                >
                  <div className="w-full h-1 bg-[var(--color-gold)]/20 mb-1" />
                  <div className="w-3/4 h-0.5 bg-white/10 mb-1" />
                  <div className="w-full h-0.5 bg-white/5 mb-0.5" />
                  <div className="w-full h-0.5 bg-white/5 mb-0.5" />
                  <div className="w-2/3 h-0.5 bg-white/5" />
                </div>
              </motion.div>
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Case File reveal */}
      <AnimatePresence>
        {stage >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: [0.43, 0.13, 0.23, 0.96] }}
            className="absolute inset-0 flex flex-col items-center justify-center z-20"
          >
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <p className="text-[var(--color-gold)]/40 tracking-[8px] text-xs mb-4"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  CLASSIFIED
                </p>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, letterSpacing: '0.5em' }}
                animate={{ opacity: 1, letterSpacing: '0.3em' }}
                transition={{ delay: 1, duration: 1.5 }}
                className="text-4xl md:text-6xl lg:text-7xl text-[var(--color-gold)] mb-6 glow-text"
                style={{ fontFamily: 'Cinzel, serif', fontWeight: 800 }}
              >
                CASE FILE #221B
              </motion.h1>

              <div className="victorian-divider my-6">
                <span className="ornament text-[var(--color-gold)]">⬥</span>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="space-y-4"
              >
                <div>
                  <p className="text-[var(--color-ivory)]/40 tracking-[4px] text-xs mb-1"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    LEAD INVESTIGATION OFFICER
                  </p>
                  <p className="text-2xl md:text-3xl text-[var(--color-gold)] tracking-[6px]"
                    style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}
                  >
                    BANU
                  </p>
                </div>

                <div className="victorian-divider py-2">
                  <span className="ornament text-[var(--color-gold)]/30 text-sm">✦</span>
                </div>

                <div>
                  <p className="text-[var(--color-ivory)]/40 tracking-[4px] text-xs mb-1"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    CASE SUBJECT
                  </p>
                  <p className="text-2xl md:text-3xl text-[var(--color-ivory)] tracking-[6px]"
                    style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}
                  >
                    SYED FARIS
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        whileHover={{ opacity: 1 }}
        onClick={() => onComplete()}
        className="absolute bottom-8 right-8 z-30 text-[var(--color-gold)]/40 text-xs tracking-[4px] uppercase hover:text-[var(--color-gold)] transition-colors"
        style={{ fontFamily: 'Cinzel, serif' }}
      >
        Skip ▸
      </motion.button>
    </motion.div>
  )
}
