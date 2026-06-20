import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

function TypewriterLine({ text, delay = 0, speed = 35, className = '' }) {
  const [displayed, setDisplayed] = useState('')
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), delay)
    return () => clearTimeout(t)
  }, [delay])

  useEffect(() => {
    if (!started) return
    let i = 0
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1))
        i++
      } else {
        clearInterval(timer)
      }
    }, speed)
    return () => clearInterval(timer)
  }, [started, text, speed])

  if (!started) return null

  return (
    <span className={className}>
      {displayed}
      {displayed.length < text.length && <span className="typewriter-cursor" />}
    </span>
  )
}

export default function Chapter1({ onComplete }) {
  const [showContent, setShowContent] = useState(false)
  const containerRef = useRef(null)
  const fileRef = useRef(null)

  useEffect(() => {
    // Animate the case file opening
    const tl = gsap.timeline()
    
    if (fileRef.current) {
      tl.fromTo(fileRef.current,
        { rotateY: -90, opacity: 0 },
        { rotateY: 0, opacity: 1, duration: 1.5, ease: 'power3.out', delay: 0.5 }
      )
    }

    setTimeout(() => setShowContent(true), 1000)
  }, [])

  const infoItems = [
    { label: 'Investigation Officer', value: 'Banu', delay: 1500 },
    { label: 'Rank', value: 'Chief Investigation Officer', delay: 2500 },
    { label: 'Status', value: 'Active', delay: 3500 },
    { label: 'Clearance Level', value: 'Highest', delay: 4500 },
    { label: 'Case Designation', value: '#221B', delay: 5500 },
    { label: 'Priority', value: 'Maximum — Eyes Only', delay: 6500 },
    { label: 'Date Assigned', value: 'Present Day', delay: 7500 },
  ]

  return (
    <motion.div
      ref={containerRef}
      className="min-h-screen bg-[var(--color-dark)] flex flex-col items-center justify-center px-4 py-16 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Chapter header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="text-center mb-12"
      >
        <p className="text-[var(--color-gold)]/40 tracking-[8px] text-xs mb-2"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          CHAPTER I
        </p>
        <h1 className="text-3xl md:text-5xl text-[var(--color-gold)] tracking-[6px] glow-text"
          style={{ fontFamily: 'Cinzel, serif', fontWeight: 700 }}
        >
          THE ASSIGNMENT
        </h1>
        <div className="victorian-divider">
          <span className="ornament">⬥</span>
        </div>
      </motion.div>

      {/* Case file document */}
      <div
        ref={fileRef}
        className="w-full max-w-2xl relative"
        style={{ perspective: '1000px' }}
      >
        <div className="relative border-2 border-[var(--color-gold)]/30 bg-gradient-to-b from-[#0f0f0f] to-[#0a0a0a] p-8 md:p-12 rounded-sm"
          style={{
            boxShadow: '0 0 0 4px rgba(201,168,76,0.05), 0 20px 60px rgba(0,0,0,0.5)',
          }}
        >
          {/* Inner border */}
          <div className="absolute inset-3 border border-[var(--color-gold)]/10 pointer-events-none" />

          {/* Top classified stamp */}
          <div className="absolute top-4 right-4 md:top-6 md:right-6">
            <motion.div
              initial={{ opacity: 0, scale: 1.5, rotate: -20 }}
              animate={{ opacity: 0.7, scale: 1, rotate: -12 }}
              transition={{ delay: 1, duration: 0.3, type: 'spring' }}
              className="classified-stamp text-xs md:text-sm"
            >
              CLASSIFIED
            </motion.div>
          </div>

          {/* Header */}
          <div className="text-center mb-8 pt-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-[var(--color-gold)]/30" />
              <span className="text-[var(--color-gold)] text-lg">⚜</span>
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-[var(--color-gold)]/30" />
            </div>
            <h2 className="text-xl md:text-2xl text-[var(--color-gold)]/80 tracking-[6px]"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              CONFIDENTIAL CASE FILE
            </h2>
          </div>

          {/* Info items with typewriter effect */}
          {showContent && (
            <div className="space-y-6">
              {infoItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.3, duration: 0.6 }}
                  className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-4 border-b border-[var(--color-gold)]/10 pb-4"
                >
                  <span className="text-[var(--color-gold)]/40 tracking-[3px] text-xs uppercase shrink-0 w-48"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    {item.label}
                  </span>
                  <span className="text-[var(--color-ivory)] text-lg"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    <TypewriterLine text={item.value} delay={item.delay} speed={40} />
                  </span>
                </motion.div>
              ))}
            </div>
          )}

          {/* Wax seal at bottom */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3, duration: 0.5, type: 'spring' }}
            className="flex justify-center mt-8"
          >
            <div className="wax-seal">MI6</div>
          </motion.div>

          {/* Ink stain decoration */}
          <div className="absolute bottom-2 left-4 w-8 h-8 rounded-full opacity-5"
            style={{
              background: 'radial-gradient(circle, var(--color-gold) 0%, transparent 70%)',
            }}
          />
        </div>
      </div>

      {/* Proceed button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 5, duration: 0.8 }}
        onClick={onComplete}
        className="mt-12 px-8 py-3 border border-[var(--color-gold)]/30 text-[var(--color-gold)] tracking-[4px] text-sm
          hover:bg-[var(--color-gold)]/10 hover:border-[var(--color-gold)]/60 transition-all duration-500
          relative overflow-hidden group"
        style={{ fontFamily: 'Cinzel, serif' }}
      >
        <span className="relative z-10">PROCEED TO DOSSIER</span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--color-gold)]/5 to-transparent
          translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      </motion.button>
    </motion.div>
  )
}
