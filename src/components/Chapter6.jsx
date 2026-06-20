import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'

const DEDUCTIONS = [
  {
    id: 1,
    label: 'OBSERVATION #1',
    title: 'The Nature of Character',
    text: 'Syed Faris possesses a character of exceptional quality — forged not through privilege, but through deliberate choice. Every action observed confirms a deep-seated integrity that cannot be fabricated.',
  },
  {
    id: 2,
    label: 'OBSERVATION #2',
    title: 'The Depth of Intellect',
    text: 'His intellectual capacity extends far beyond mere knowledge. It encompasses wisdom, empathy, and the rare ability to see situations from multiple perspectives simultaneously. A mind worthy of the highest admiration.',
  },
  {
    id: 3,
    label: 'OBSERVATION #3',
    title: 'The Strength Within',
    text: 'Beneath the calm exterior lies a strength that has been tested and proven. He does not merely endure challenges — he transforms them into stepping stones. This resilience is his greatest asset.',
  },
  {
    id: 4,
    label: 'OBSERVATION #4',
    title: 'The Impact on Others',
    text: 'Every person who enters his sphere of influence is left better for the encounter. His presence elevates, inspires, and motivates. This effect is natural, not manufactured — making it all the more remarkable.',
  },
  {
    id: 5,
    label: 'OBSERVATION #5',
    title: 'The Final Assessment',
    text: 'In the entire history of this investigation division, no subject has scored higher on integrity, capability, and genuine human quality. Syed Faris is, by every measure, an extraordinary individual.',
  },
]

function SpotlightEffect() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-full"
        style={{
          background: `
            radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.06) 0%, transparent 60%),
            radial-gradient(ellipse at 50% 30%, rgba(201,168,76,0.03) 0%, transparent 50%)
          `,
        }}
      />
    </div>
  )
}

export default function Chapter6({ onComplete }) {
  const [currentDeduction, setCurrentDeduction] = useState(-1)
  const [showIntro, setShowIntro] = useState(true)
  const containerRef = useRef(null)

  useEffect(() => {
    // Show intro, then start deductions
    const introTimer = setTimeout(() => {
      setShowIntro(false)
      setCurrentDeduction(0)
    }, 4000)

    return () => clearTimeout(introTimer)
  }, [])

  useEffect(() => {
    if (currentDeduction < 0 || currentDeduction >= DEDUCTIONS.length) return
    // Auto-advance deductions
    const timer = setTimeout(() => {
      if (currentDeduction < DEDUCTIONS.length - 1) {
        setCurrentDeduction(prev => prev + 1)
      }
    }, 6000)
    return () => clearTimeout(timer)
  }, [currentDeduction])

  return (
    <motion.div
      ref={containerRef}
      className="min-h-screen bg-black flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Dark room atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,10,10,0.8)_0%,black_100%)]" />
      <SpotlightEffect />

      {/* Floating dust particles */}
      {Array.from({ length: 20 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-[var(--color-gold)]/20"
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
          }}
          animate={{
            y: [null, Math.random() * -200],
            x: [null, `+=${(Math.random() - 0.5) * 100}`],
            opacity: [0, 0.4, 0],
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 w-full max-w-3xl text-center">
        {/* Chapter header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-16"
        >
          <p className="text-[var(--color-gold)]/40 tracking-[8px] text-xs mb-2"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            CHAPTER VI
          </p>
          <h1 className="text-2xl md:text-5xl text-[var(--color-gold)] tracking-[4px] md:tracking-[6px] glow-text"
            style={{ fontFamily: 'Cinzel, serif', fontWeight: 700 }}
          >
            DEDUCTION CHAMBER
          </h1>
          <div className="victorian-divider">
            <span className="ornament">⬥</span>
          </div>
        </motion.div>

        {/* Intro text */}
        <AnimatePresence>
          {showIntro && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 1 }}
              className="mb-12"
            >
              <p className="text-xl md:text-3xl text-[var(--color-ivory)]/60 italic leading-relaxed"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                "After extensive investigation..."
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Deductions */}
        <AnimatePresence mode="wait">
          {currentDeduction >= 0 && currentDeduction < DEDUCTIONS.length && (
            <motion.div
              key={currentDeduction}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40, scale: 0.95 }}
              transition={{ duration: 1, ease: [0.43, 0.13, 0.23, 0.96] }}
              className="relative"
            >
              {/* Gold flash on entry */}
              <motion.div
                initial={{ opacity: 0.5, scale: 1 }}
                animate={{ opacity: 0, scale: 2 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 rounded-lg"
                style={{
                  background: 'radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 60%)',
                }}
              />

              <div className="mb-4">
                <span className="text-[var(--color-gold)]/40 tracking-[6px] text-xs"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  {DEDUCTIONS[currentDeduction].label}
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl text-[var(--color-gold)] mb-6 tracking-[3px]"
                style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}
              >
                {DEDUCTIONS[currentDeduction].title}
              </h3>

              <p className="text-[var(--color-ivory)]/60 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {DEDUCTIONS[currentDeduction].text}
              </p>

              {/* Decorative underline */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '60%' }}
                transition={{ delay: 0.5, duration: 1 }}
                className="h-px bg-gradient-to-r from-transparent via-[var(--color-gold)]/30 to-transparent mx-auto mt-8"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress indicators */}
        {currentDeduction >= 0 && (
          <div className="flex justify-center gap-3 mt-12">
            {DEDUCTIONS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentDeduction(i)}
                className={`w-8 h-1 rounded-full transition-all duration-500 ${
                  i === currentDeduction
                    ? 'bg-[var(--color-gold)]'
                    : i < currentDeduction
                    ? 'bg-[var(--color-gold)]/30'
                    : 'bg-white/10'
                }`}
              />
            ))}
          </div>
        )}

        {/* Proceed button */}
        {currentDeduction >= DEDUCTIONS.length - 1 && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3 }}
            onClick={onComplete}
            className="mt-16 px-8 py-3 border border-[var(--color-gold)]/30 text-[var(--color-gold)] tracking-[4px] text-sm
              hover:bg-[var(--color-gold)]/10 hover:border-[var(--color-gold)]/60 transition-all duration-500
              relative overflow-hidden group"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            <span className="relative z-10">PROCEED TO FINAL REPORT</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--color-gold)]/5 to-transparent
              translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}
