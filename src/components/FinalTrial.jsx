import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const VERDICTS = [
  {
    id: 'A',
    title: 'A. Syed Faris was misunderstood.',
    description: 'His actions were interpreted as defiant or secretive by the nobility, but his true intent was to protect and elevate those around him from behind the scenes.',
    explanation: `Officer Banu's detailed ledger reveals a striking pattern: every action that appeared suspicious was, in truth, a calculated shield. Syed Faris operated in the shadows not to deceive, but because the rigid aristocratic framework of London would have crushed his reforms had they been public. 

The missing timeline entries correspond exactly to key moments where the vulnerable were shielded from exploitation. The apparently contradictory statements from witnesses were deliberate misdirections provided by those he aided, protecting their benefactor. By choosing this verdict, you have pierced the veil of rumor to recognize a silent protector. The truth is recorded: Syed Faris was misunderstood, his secrecy the ultimate form of selflessness.`
  },
  {
    id: 'B',
    title: 'B. Syed Faris deliberately hid the truth.',
    description: 'He masterfully orchestrated the entire scenario, leaving crumbs of evidence to test the intelligence of MI6 and lead them to a pre-planned conclusion.',
    explanation: `The investigation has proceeded exactly as Syed Faris intended. A mind of his caliber does not leave paper trails by accident; the logical inconsistencies and carefully placed notebook entries were invitation markers for a worthy investigator. 

He understood that if MI6 deduced the truth themselves, they would become partners in his design rather than adversaries. The final archives do not represent a discovery, but a delivery. Every clue has led to this exact courtroom, confirming that he deliberately hid the truth to filter out those who lack the intellect to comprehend his ultimate plan. The verdict is confirmed: he remains a master chess player.`
  },
  {
    id: 'C',
    title: 'C. Circumstances forced Syed Faris into his actions.',
    description: 'Faced with systemic corruption and limited choices, he adopted a dual identity to navigate the dangerous political waters of the era.',
    explanation: `London's cold, corrupt underbelly left no room for conventional justice. The evidence board highlights a series of closed doors: legal channels blocked, aristocratic influence overriding fair play, and an environment hostile to change. 

Syed Faris did not choose the shadows out of preference; circumstances forced his hand. To survive and make a difference, a dual identity was the only logical recourse. His personal journal entries trace a path of reluctant adaptation, showing a good man compelled by the weights of his era to perform acts of quiet defiance. The truth is recorded: he was a product of a broken system, doing what was necessary to survive.`
  },
  {
    id: 'D',
    title: 'D. Another unseen factor influenced the entire case.',
    description: 'A hidden benefactor or organization was directing events from the dark, using Syed Faris as a crucial piece in a much larger game.',
    explanation: `Beyond the subject lies a grander shadow. Look closely at the connection strings: several lines lead off the edge of the evidence board, representing a hidden influence. Syed Faris was not acting in isolation, but as the focal point of a larger, unseen network. 

Every observation, from the timeline anomalies to the anonymous letters, suggests a patron or organization coordinating behind the scenes. This verdict acknowledges that we have only scratched the surface of Case File #221B. The truth is confirmed: Syed Faris was a vital piece, but the chessboard extends far beyond him.`
  }
]

export default function FinalTrial({ onComplete }) {
  const [stage, setStage] = useState('decision') // decision, animation, explanation
  const [selectedVerdict, setSelectedVerdict] = useState(null)

  const handleSelectVerdict = (verdict) => {
    setSelectedVerdict(verdict)
    setStage('animation')
  }

  // Handle dramatic animation transition
  useEffect(() => {
    if (stage === 'animation') {
      const timer = setTimeout(() => {
        setStage('explanation')
      }, 4000)
      return () => clearTimeout(timer)
    }
  }, [stage])

  return (
    <motion.div
      className="min-h-screen bg-black relative flex items-center justify-center overflow-hidden px-4 py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Background Courtroom Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,15,10,0.4)_0%,black_100%)] z-0" />

      {/* Stained Glass Rain Effect (Simulated behind content) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-0">
        {Array.from({ length: 15 }, (_, i) => (
          <div
            key={i}
            className="absolute bg-gradient-to-b from-white/20 to-transparent w-[1px]"
            style={{
              height: `${100 + Math.random() * 200}px`,
              left: `${Math.random() * 100}%`,
              top: `${-200 + Math.random() * 100}%`,
              animation: `rainFall ${0.5 + Math.random() * 0.5}s linear infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Stage 1: The Decision */}
        {stage === 'decision' && (
          <motion.div
            key="decision"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 w-full max-w-4xl text-center"
          >
            <p className="text-[var(--color-gold)]/40 tracking-[8px] text-xs mb-2"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              ✦ THE FINAL TRIAL ✦
            </p>
            <h1 className="text-3xl md:text-5xl text-[var(--color-gold)] tracking-[6px] mb-8 glow-text"
              style={{ fontFamily: 'Cinzel, serif', fontWeight: 800 }}
            >
              CHOOSE THE VERDICT
            </h1>

            <div className="bg-gradient-to-b from-[#0f0e0b]/90 to-black border border-[var(--color-gold)]/20 p-8 rounded-sm mb-8 relative">
              <div className="absolute inset-2 border border-[var(--color-gold)]/5 pointer-events-none" />
              <p className="text-[var(--color-ivory)]/70 text-lg md:text-xl leading-relaxed italic mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                "Investigation Officer Banu has completed the investigation."
              </p>
              <p className="text-[var(--color-gold)]/60 text-base md:text-lg tracking-[2px] mb-2"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                HOWEVER, THE FINAL VERDICT REMAINS UNDECIDED.
              </p>
              <p className="text-[var(--color-ivory)]/50 text-sm md:text-base"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                The truth shall now be determined by you.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {VERDICTS.map((verdict) => (
                <button
                  key={verdict.id}
                  onClick={() => handleSelectVerdict(verdict)}
                  className="bg-black/40 border border-[var(--color-gold)]/10 p-6 rounded-sm hover:border-[var(--color-gold)]/50
                    hover:bg-[var(--color-gold)]/5 transition-all duration-300 group text-left relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--color-gold)]/2 to-transparent
                    translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  <h3 className="text-[var(--color-gold)] text-lg mb-2 font-semibold"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    {verdict.title}
                  </h3>
                  <p className="text-[var(--color-ivory)]/50 text-sm leading-relaxed"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {verdict.description}
                  </p>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Stage 2: Verdict Animation */}
        {stage === 'animation' && (
          <motion.div
            key="animation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 text-center"
          >
            {/* Golden light burst and particles */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.8] }}
              transition={{ duration: 3, times: [0, 0.5, 1], repeat: Infinity }}
              className="absolute inset-0 -z-10 bg-radial-gradient from-[var(--color-gold)]/10 to-transparent blur-3xl"
            />

            {/* Flying papers simulation */}
            {Array.from({ length: 15 }, (_, i) => (
              <motion.div
                key={i}
                className="absolute w-8 h-10 bg-white/10 border border-white/5"
                initial={{
                  x: (Math.random() - 0.5) * 400,
                  y: 300,
                  rotate: Math.random() * 360,
                }}
                animate={{
                  y: -400,
                  x: `+=${(Math.random() - 0.5) * 200}`,
                  rotate: `+=${(Math.random() - 0.5) * 180}`,
                }}
                transition={{
                  duration: 2.5 + Math.random() * 1.5,
                  ease: 'easeOut',
                }}
              />
            ))}

            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              <h2 className="text-[var(--color-gold)]/30 tracking-[10px] text-sm mb-4"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                VERDICT SELECTED
              </h2>
              <h1 className="text-4xl md:text-7xl text-[var(--color-gold)] tracking-[16px] glow-text mb-6"
                style={{ fontFamily: 'Cinzel, serif', fontWeight: 900 }}
              >
                VERDICT CONFIRMED
              </h1>
              <div className="victorian-divider">
                <span className="ornament text-[var(--color-gold)]">⬥</span>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Stage 3: The Explanation */}
        {stage === 'explanation' && (
          <motion.div
            key="explanation"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 w-full max-w-3xl"
          >
            <div className="bg-gradient-to-b from-[#0e0e0a] to-black border-2 border-[var(--color-gold)]/20 p-8 md:p-12 rounded-sm relative"
              style={{ boxShadow: '0 10px 40px rgba(0,0,0,0.8)' }}
            >
              <div className="absolute inset-3 border border-[var(--color-gold)]/5 pointer-events-none" />

              <div className="text-center mb-8">
                <p className="text-[var(--color-gold)]/40 tracking-[6px] text-xs mb-1"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  CASE STUDY RECONSTRUCTION
                </p>
                <h2 className="text-2xl md:text-3xl text-[var(--color-gold)] tracking-[3px]"
                  style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}
                >
                  WHAT REALLY HAPPENED
                </h2>
                <div className="w-16 h-px bg-[var(--color-gold)]/20 mx-auto mt-3" />
              </div>

              <div className="text-[var(--color-ivory)]/75 space-y-4 text-base md:text-lg leading-relaxed whitespace-pre-line"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {selectedVerdict.explanation}
              </div>

              <div className="mt-12 pt-8 border-t border-[var(--color-gold)]/10 text-center">
                <h3 className="text-[var(--color-gold)]/40 tracking-[6px] text-xs mb-2"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  CASE STATUS
                </h3>
                <p className="text-xl text-[var(--color-gold)] tracking-[4px] mb-1"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  CASE FILE #221B CLOSED
                </p>
                <p className="text-[var(--color-ivory)]/40 text-sm italic"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  "The truth has been recorded."
                </p>
              </div>
            </div>

            <div className="flex justify-center mt-8">
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                onClick={onComplete}
                className="px-8 py-3 border border-[var(--color-gold)]/30 text-[var(--color-gold)] tracking-[4px] text-sm
                  hover:bg-[var(--color-gold)]/10 hover:border-[var(--color-gold)]/60 transition-all duration-500
                  relative overflow-hidden group"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                <span className="relative z-10">PROCEED TO EPILOGUE</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--color-gold)]/5 to-transparent
                  translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
