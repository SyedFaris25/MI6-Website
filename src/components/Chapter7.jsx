import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const REPORT_SECTIONS = {
  summary: `After extensive investigation conducted by Chief Investigation Officer Banu, the truth surrounding Syed Faris has been documented in its entirety. This report represents the culmination of weeks of careful observation, analysis, and deduction.`,
  
  keyFindings: [
    'Subject demonstrates unwavering integrity across all observed scenarios',
    'Intelligence quotient places subject in the highest percentile of all documented cases',
    'Emotional depth and empathy levels exceed standard measurement scales',
    'Leadership capability is innate and consistently positive in its influence',
    'Character consistency is the highest ever recorded in this division\'s history',
    'No deceptive patterns detected — a first in over a decade of operations',
  ],

  personalityAnalysis: `Syed Faris represents a rare convergence of qualities that are typically found in isolation: exceptional intelligence paired with genuine humility, quiet strength combined with deep sensitivity, natural authority balanced by authentic care for others. The investigation has revealed not a puzzle to be solved, but a person to be admired. His character is not a mask but a mirror — reflecting back the best of what humanity can offer.`,

  finalObservations: [
    'This investigation began as an assignment and has concluded as a privilege.',
    'The subject has, unknowingly, taught the investigator as much as the investigator has learned about the subject.',
    'Syed Faris does not merely meet the standards of exceptional character — he redefines them.',
    'This officer\'s recommendation: The world needs more individuals of this caliber.',
    'Case assessment: The mystery was never about what Syed Faris is hiding. The mystery is how one person can be this genuinely remarkable.',
  ],
}

export default function Chapter7({ onComplete }) {
  const [revealStage, setRevealStage] = useState(0)
  const [showShelves, setShowShelves] = useState(true)

  useEffect(() => {
    // Animate shelves away, then reveal report
    const timers = [
      setTimeout(() => setShowShelves(false), 2000),
      setTimeout(() => setRevealStage(1), 3000), // Summary
      setTimeout(() => setRevealStage(2), 5000), // Key findings
      setTimeout(() => setRevealStage(3), 7000), // Personality
      setTimeout(() => setRevealStage(4), 9000), // Final observations
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <motion.div
      className="min-h-screen bg-[var(--color-dark)] relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Archive room shelves background */}
      <AnimatePresence>
        {showShelves && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="relative w-full max-w-6xl h-full">
              {/* Shelf rows */}
              {Array.from({ length: 5 }, (_, row) => (
                <div
                  key={row}
                  className="absolute w-full flex gap-2 justify-center"
                  style={{ top: `${15 + row * 17}%` }}
                >
                  {Array.from({ length: 12 }, (_, col) => (
                    <motion.div
                      key={col}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.05 * (row * 12 + col) }}
                      className="w-6 md:w-10 rounded-sm"
                      style={{
                        height: `${30 + Math.random() * 30}px`,
                        background: `linear-gradient(135deg, ${
                          ['#2a1f0f', '#1a120a', '#0f1a0f', '#1a0f0f', '#0f0f1a'][Math.floor(Math.random() * 5)]
                        }, ${
                          ['#3a2f1f', '#2a221a', '#1f2a1f', '#2a1f1f', '#1f1f2a'][Math.floor(Math.random() * 5)]
                        })`,
                        borderRight: '1px solid rgba(201,168,76,0.05)',
                      }}
                    />
                  ))}
                  {/* Shelf */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--color-gold)]/10 to-transparent" />
                </div>
              ))}

              {/* Archive room text */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 3, times: [0, 0.5, 1] }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <h2 className="text-4xl md:text-6xl text-[var(--color-gold)]/20 tracking-[12px]"
                  style={{ fontFamily: 'Cinzel, serif', fontWeight: 800 }}
                >
                  ARCHIVES
                </h2>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Report content */}
      <div className="relative z-10 flex flex-col items-center px-4 py-16 min-h-screen">
        {/* Chapter header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="text-center mb-12"
        >
          <p className="text-[var(--color-gold)]/40 tracking-[8px] text-xs mb-2"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            CHAPTER VII
          </p>
          <h1 className="text-3xl md:text-5xl text-[var(--color-gold)] tracking-[6px] glow-text"
            style={{ fontFamily: 'Cinzel, serif', fontWeight: 700 }}
          >
            FINAL REPORT
          </h1>
          <div className="victorian-divider">
            <span className="ornament">⬥</span>
          </div>
        </motion.div>

        {/* Report document */}
        <div className="w-full max-w-3xl">
          <div className="relative bg-gradient-to-b from-[#0f0f0f] to-[#0a0a0a] border-2 border-[var(--color-gold)]/20 p-8 md:p-12 rounded-sm"
            style={{ boxShadow: '0 0 0 4px rgba(201,168,76,0.03), 0 20px 60px rgba(0,0,0,0.5)' }}
          >
            {/* Inner border */}
            <div className="absolute inset-3 border border-[var(--color-gold)]/8 pointer-events-none" />

            {/* Top seal */}
            <div className="flex justify-center mb-8">
              <div className="flex items-center gap-4">
                <div className="w-20 h-px bg-gradient-to-r from-transparent to-[var(--color-gold)]/30" />
                <span className="text-[var(--color-gold)] text-2xl">⚜</span>
                <div className="w-20 h-px bg-gradient-to-l from-transparent to-[var(--color-gold)]/30" />
              </div>
            </div>

            {/* Classified stamp */}
            <motion.div
              initial={{ opacity: 0, scale: 1.5 }}
              animate={{ opacity: 0.6, scale: 1 }}
              transition={{ delay: 3, type: 'spring' }}
              className="absolute top-6 right-6"
            >
              <div className="classified-stamp text-xs">FINAL</div>
            </motion.div>

            {/* Summary */}
            <AnimatePresence>
              {revealStage >= 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  className="mb-8"
                >
                  <h3 className="text-[var(--color-gold)]/50 tracking-[4px] text-xs mb-4"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    EXECUTIVE SUMMARY
                  </h3>
                  <p className="text-[var(--color-ivory)]/60 leading-relaxed text-lg italic"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {REPORT_SECTIONS.summary}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Key Findings */}
            <AnimatePresence>
              {revealStage >= 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  className="mb-8 pt-6 border-t border-[var(--color-gold)]/10"
                >
                  <h3 className="text-[var(--color-gold)]/50 tracking-[4px] text-xs mb-4"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    KEY FINDINGS
                  </h3>
                  <div className="space-y-3">
                    {REPORT_SECTIONS.keyFindings.map((finding, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.15 }}
                        className="flex items-start gap-3"
                      >
                        <span className="text-emerald-500/60 mt-1 shrink-0">✓</span>
                        <span className="text-[var(--color-ivory)]/60 text-sm md:text-base leading-relaxed"
                          style={{ fontFamily: 'Cormorant Garamond, serif' }}
                        >
                          {finding}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Personality Analysis */}
            <AnimatePresence>
              {revealStage >= 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  className="mb-8 pt-6 border-t border-[var(--color-gold)]/10"
                >
                  <h3 className="text-[var(--color-gold)]/50 tracking-[4px] text-xs mb-4"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    PERSONALITY ANALYSIS
                  </h3>
                  <p className="text-[var(--color-ivory)]/60 leading-relaxed"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.05rem' }}
                  >
                    {REPORT_SECTIONS.personalityAnalysis}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Final Observations */}
            <AnimatePresence>
              {revealStage >= 4 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  className="pt-6 border-t border-[var(--color-gold)]/10"
                >
                  <h3 className="text-[var(--color-gold)]/50 tracking-[4px] text-xs mb-4"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    FINAL OBSERVATIONS — OFFICER BANU
                  </h3>
                  <div className="space-y-4">
                    {REPORT_SECTIONS.finalObservations.map((obs, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 + i * 0.3 }}
                        className="pl-4 border-l-2 border-[var(--color-gold)]/20"
                      >
                        <p className="text-[var(--color-ivory)]/50 italic leading-relaxed"
                          style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.05rem' }}
                        >
                          "{obs}"
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Signature */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3 }}
                    className="mt-8 flex items-end justify-between"
                  >
                    <div>
                      <p className="text-[var(--color-gold)]/40 text-sm mb-1"
                        style={{ fontFamily: 'Dancing Script, cursive' }}
                      >
                        Officer Banu
                      </p>
                      <div className="w-32 h-px bg-[var(--color-gold)]/30" />
                      <p className="text-[var(--color-ivory)]/20 text-xs mt-1"
                        style={{ fontFamily: 'Cinzel, serif' }}
                      >
                        Chief Investigation Officer
                      </p>
                    </div>
                    <div className="wax-seal text-[7px]">MI6</div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Proceed button */}
        {revealStage >= 4 && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4 }}
            onClick={onComplete}
            className="mt-12 px-8 py-3 border border-[var(--color-gold)]/30 text-[var(--color-gold)] tracking-[4px] text-sm
              hover:bg-[var(--color-gold)]/10 hover:border-[var(--color-gold)]/60 transition-all duration-500
              relative overflow-hidden group"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            <span className="relative z-10">CASE CONCLUSION</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--color-gold)]/5 to-transparent
              translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}
