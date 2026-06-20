import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'

const LETTER_TEXT = `Investigation Officer Banu,

A matter of unusual significance has reached our desk.

The subject known as Syed Faris has become the center of an increasingly complex mystery.

Your assignment begins immediately.`

function VictorianClock({ visible }) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const seconds = time.getSeconds()
  const minutes = time.getMinutes()
  const hours = time.getHours() % 12

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.8 }}
      transition={{ duration: 2, ease: 'easeOut' }}
      className="relative w-48 h-48 md:w-64 md:h-64"
    >
      {/* Clock face */}
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {/* Outer ring */}
        <circle cx="100" cy="100" r="95" fill="none" stroke="url(#goldGrad)" strokeWidth="2" />
        <circle cx="100" cy="100" r="88" fill="none" stroke="rgba(201,168,76,0.2)" strokeWidth="1" />
        
        {/* Inner decorative circle */}
        <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(201,168,76,0.1)" strokeWidth="0.5" />
        
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c9a84c" />
            <stop offset="50%" stopColor="#d4b963" />
            <stop offset="100%" stopColor="#a07d2e" />
          </linearGradient>
        </defs>

        {/* Roman numerals */}
        {['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].map((num, i) => {
          const angle = (i * 30 - 90) * (Math.PI / 180)
          const x = 100 + 70 * Math.cos(angle)
          const y = 100 + 70 * Math.sin(angle)
          return (
            <text
              key={num}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#c9a84c"
              fontSize={num === 'XII' ? '10' : '9'}
              fontFamily="Cinzel, serif"
              fontWeight="600"
            >
              {num}
            </text>
          )
        })}

        {/* Tick marks */}
        {Array.from({ length: 60 }, (_, i) => {
          const angle = (i * 6 - 90) * (Math.PI / 180)
          const isHour = i % 5 === 0
          const r1 = isHour ? 82 : 85
          const r2 = 88
          return (
            <line
              key={i}
              x1={100 + r1 * Math.cos(angle)}
              y1={100 + r1 * Math.sin(angle)}
              x2={100 + r2 * Math.cos(angle)}
              y2={100 + r2 * Math.sin(angle)}
              stroke={isHour ? '#c9a84c' : 'rgba(201,168,76,0.3)'}
              strokeWidth={isHour ? '2' : '0.5'}
            />
          )
        })}

        {/* Hour hand */}
        <line
          x1="100"
          y1="100"
          x2={100 + 40 * Math.cos(((hours * 30 + minutes * 0.5) - 90) * Math.PI / 180)}
          y2={100 + 40 * Math.sin(((hours * 30 + minutes * 0.5) - 90) * Math.PI / 180)}
          stroke="#c9a84c"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Minute hand */}
        <line
          x1="100"
          y1="100"
          x2={100 + 55 * Math.cos((minutes * 6 - 90) * Math.PI / 180)}
          y2={100 + 55 * Math.sin((minutes * 6 - 90) * Math.PI / 180)}
          stroke="#d4b963"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Second hand */}
        <line
          x1="100"
          y1="100"
          x2={100 + 60 * Math.cos((seconds * 6 - 90) * Math.PI / 180)}
          y2={100 + 60 * Math.sin((seconds * 6 - 90) * Math.PI / 180)}
          stroke="#8b0000"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Center dot */}
        <circle cx="100" cy="100" r="4" fill="#c9a84c" />
        <circle cx="100" cy="100" r="2" fill="#0a0a0a" />
      </svg>
    </motion.div>
  )
}

function TypewriterText({ text, delay = 0, speed = 40, onComplete, className = '' }) {
  const [displayed, setDisplayed] = useState('')
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), delay)
    return () => clearTimeout(startTimer)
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
        onComplete?.()
      }
    }, speed)
    return () => clearInterval(timer)
  }, [started, text, speed, onComplete])

  return (
    <span className={className}>
      {displayed}
      {started && displayed.length < text.length && <span className="typewriter-cursor" />}
    </span>
  )
}

function Envelope({ visible, opened, onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 50 }}
      transition={{ duration: 1.5 }}
      className="relative cursor-pointer"
      onClick={onOpen}
    >
      <motion.div
        className="relative w-72 md:w-96 mx-auto"
        animate={opened ? { rotateX: 0 } : {}}
      >
        {/* Envelope body */}
        <div className="relative bg-gradient-to-b from-[#2a1f0f] to-[#1a120a] border border-[var(--color-gold)]/30 rounded-sm p-8 md:p-12"
          style={{ boxShadow: '0 10px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(201,168,76,0.1)' }}
        >
          {/* Envelope flap */}
          <motion.div
            className="absolute -top-px left-0 right-0 h-20 md:h-28 origin-bottom overflow-hidden"
            animate={opened ? { rotateX: 180, opacity: 0 } : {}}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          >
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(135deg, #2a1f0f 50%, transparent 50%)',
                borderBottom: '1px solid rgba(201,168,76,0.3)',
              }}
            />
          </motion.div>

          {/* Wax seal */}
          <motion.div
            className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
            animate={opened ? { scale: 0, rotate: 180, opacity: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="wax-seal text-[8px]">MI6</div>
          </motion.div>

          {/* Letter content */}
          <AnimatePresence>
            {opened && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="text-center"
              >
                <div className="text-[var(--color-ivory)] text-sm md:text-base leading-relaxed"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {LETTER_TEXT.split('\n').map((line, i) => (
                    <p key={i} className={`${line ? 'mb-3' : 'mb-1'} ${i === 0 ? 'text-[var(--color-gold)] font-semibold italic' : ''}`}>
                      {line}
                    </p>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!opened && (
            <div className="text-center py-4">
              <p className="text-[var(--color-gold)]/50 text-xs tracking-[6px] uppercase"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                Click to open
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function OpeningSequence({ onComplete }) {
  const [stage, setStage] = useState(0)
  // 0 = darkness, 1 = clock appears, 2 = MI6 text, 3 = assignment text, 4 = envelope, 5 = envelope opened, 6 = transition out
  const containerRef = useRef(null)

  useEffect(() => {
    // Auto-advance stages
    const timers = [
      setTimeout(() => setStage(1), 1500),   // Show clock
      setTimeout(() => setStage(2), 4000),   // MI6 CONFIDENTIAL
      setTimeout(() => setStage(3), 7000),   // Assignment text
      setTimeout(() => setStage(4), 10000),  // Show envelope
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  const handleEnvelopeOpen = useCallback(() => {
    if (stage === 4) {
      setStage(5)
      // After reading, transition out
      setTimeout(() => {
        setStage(6)
        setTimeout(onComplete, 2000)
      }, 8000)
    }
  }, [stage, onComplete])

  return (
    <motion.div
      ref={containerRef}
      className="fixed inset-0 bg-black flex flex-col items-center justify-center overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
      style={{ zIndex: 50 }}
    >
      {/* Background vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.8)_70%,black_100%)]" />

      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a84c' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Stage content */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-4">
        {/* Clock - stages 1+ */}
        <AnimatePresence>
          {stage >= 1 && stage <= 3 && (
            <motion.div
              key="clock"
              exit={{ opacity: 0, scale: 0.5, y: -50 }}
              transition={{ duration: 1 }}
            >
              <VictorianClock visible={stage >= 1} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* MI6 CONFIDENTIAL - stage 2 */}
        <AnimatePresence>
          {stage >= 2 && stage <= 4 && (
            <motion.div
              key="mi6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1.5 }}
              className="text-center"
            >
              <h1
                className="text-2xl md:text-4xl lg:text-5xl tracking-[12px] md:tracking-[20px] text-[var(--color-gold)] mb-4 glow-text"
                style={{ fontFamily: 'Cinzel, serif', fontWeight: 700 }}
              >
                MI6 CONFIDENTIAL
              </h1>
              <div className="victorian-divider">
                <span className="ornament">⬥</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Assignment text - stage 3 */}
        <AnimatePresence>
          {stage === 3 && (
            <motion.div
              key="assignment"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="text-center"
            >
              <p
                className="text-lg md:text-xl text-[var(--color-ivory)]/70 tracking-[4px]"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                <TypewriterText
                  text="A Special Investigation Has Been Assigned"
                  speed={50}
                />
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Envelope - stage 4+ */}
        <AnimatePresence>
          {(stage === 4 || stage === 5) && (
            <motion.div
              key="envelope"
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 1.5 }}
            >
              <Envelope
                visible={stage >= 4}
                opened={stage >= 5}
                onOpen={handleEnvelopeOpen}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fog transition overlay */}
      <AnimatePresence>
        {stage === 6 && (
          <motion.div
            key="fog-out"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-20"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.05) 0%, rgba(0,0,0,0.95) 50%, black 100%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Skip button */}
      {stage < 5 && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          whileHover={{ opacity: 1 }}
          onClick={() => {
            setStage(6)
            setTimeout(onComplete, 500)
          }}
          className="absolute bottom-8 right-8 text-[var(--color-gold)]/40 text-xs tracking-[4px] uppercase hover:text-[var(--color-gold)] transition-colors"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          Skip ▸
        </motion.button>
      )}
    </motion.div>
  )
}
