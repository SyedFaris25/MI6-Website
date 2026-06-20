import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const QUESTIONS = [
  {
    question: 'Who is William James Moriarty?',
    options: [
      'A common thief from the streets of London',
      'A mathematics professor who seeks to reform the corrupt class system',
      'A wealthy merchant who funds Scotland Yard',
      'A retired military officer living in solitude',
    ],
    correct: 1,
  },
  {
    question: "What is Moriarty's ultimate objective?",
    options: [
      'To become the King of England',
      'To accumulate wealth and power',
      'To create a world where people are judged by merit, not birth',
      'To defeat Sherlock Holmes at all costs',
    ],
    correct: 2,
  },
  {
    question: 'Who is Sherlock Holmes in this story?',
    options: [
      'A consulting detective and worthy rival to Moriarty',
      'A Scotland Yard inspector',
      "Moriarty's childhood friend",
      'A nobleman who secretly fights crime',
    ],
    correct: 0,
  },
  {
    question: 'In which city does the majority of the story take place?',
    options: [
      'Paris, France',
      'Berlin, Germany',
      'London, England',
      'Edinburgh, Scotland',
    ],
    correct: 2,
  },
  {
    question: 'Which social issue does Moriarty primarily challenge?',
    options: [
      'Religious persecution',
      'The rigid class system and aristocratic corruption',
      'Foreign colonization',
      'Industrial labor conditions',
    ],
    correct: 1,
  },
]

function ParticleBurst({ active, type }) {
  if (!active) return null

  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    angle: (i / 30) * 360,
    distance: Math.random() * 150 + 50,
    size: Math.random() * 6 + 2,
    delay: Math.random() * 0.3,
  }))

  const color = type === 'success' ? '#c9a84c' : '#8b0000'

  return (
    <div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
          animate={{
            x: Math.cos((p.angle * Math.PI) / 180) * p.distance,
            y: Math.sin((p.angle * Math.PI) / 180) * p.distance,
            scale: 0,
            opacity: 0,
          }}
          transition={{ duration: 0.8, delay: p.delay, ease: 'easeOut' }}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            background: color,
            boxShadow: `0 0 ${p.size * 2}px ${color}`,
          }}
        />
      ))}
    </div>
  )
}

export default function EntryExamination({ onComplete }) {
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState(null)
  const [feedback, setFeedback] = useState(null) // 'correct' | 'wrong'
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [examComplete, setExamComplete] = useState(false)
  const [showGates, setShowGates] = useState(false)
  const [shake, setShake] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (examComplete || feedback) return
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleAnswer(-1)
          return 30
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [currentQ, examComplete, feedback])

  const handleAnswer = useCallback((index) => {
    if (feedback) return
    clearInterval(timerRef.current)
    setSelected(index)

    const isCorrect = index === QUESTIONS[currentQ].correct
    setFeedback(isCorrect ? 'correct' : 'wrong')

    if (isCorrect) {
      setScore((s) => s + 1)
    } else {
      setShake(true)
      setTimeout(() => setShake(false), 600)
    }

    setTimeout(() => {
      if (currentQ < QUESTIONS.length - 1) {
        setCurrentQ((q) => q + 1)
        setSelected(null)
        setFeedback(null)
        setTimeLeft(30)
      } else {
        setExamComplete(true)
        setTimeout(() => {
          setShowGates(true)
          setTimeout(onComplete, 3000)
        }, 2000)
      }
    }, isCorrect ? 1500 : 2000)
  }, [currentQ, feedback, onComplete])

  const progress = ((currentQ + (feedback ? 1 : 0)) / QUESTIONS.length) * 100
  const question = QUESTIONS[currentQ]

  if (showGates) {
    return (
      <motion.div
        className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden"
        style={{ zIndex: 50 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.5 }}
      >
        {/* Victorian gate opening */}
        <motion.div
          className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-r from-[#0d0d0d] to-[#1a1a1a] border-r border-[var(--color-gold)]/30"
          initial={{ x: 0 }}
          animate={{ x: '-100%' }}
          transition={{ duration: 2.5, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          {/* Gate pattern */}
          <div className="absolute inset-0 flex items-center justify-end pr-8">
            <div className="text-[var(--color-gold)]/20 text-8xl" style={{ fontFamily: 'Cinzel, serif' }}>
              ⟨
            </div>
          </div>
          {/* Gate bars */}
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="absolute top-0 bottom-0 w-px bg-[var(--color-gold)]/10"
              style={{ right: `${(i + 1) * 12}%` }}
            />
          ))}
        </motion.div>

        <motion.div
          className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-[#0d0d0d] to-[#1a1a1a] border-l border-[var(--color-gold)]/30"
          initial={{ x: 0 }}
          animate={{ x: '100%' }}
          transition={{ duration: 2.5, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          <div className="absolute inset-0 flex items-center justify-start pl-8">
            <div className="text-[var(--color-gold)]/20 text-8xl" style={{ fontFamily: 'Cinzel, serif' }}>
              ⟩
            </div>
          </div>
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="absolute top-0 bottom-0 w-px bg-[var(--color-gold)]/10"
              style={{ left: `${(i + 1) * 12}%` }}
            />
          ))}
        </motion.div>

        {/* Revealed content behind gates */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="text-center z-10"
        >
          <h2 className="text-3xl md:text-5xl text-[var(--color-gold)] tracking-[8px] glow-text mb-4"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            ACCESS GRANTED
          </h2>
          <p className="text-[var(--color-ivory)]/50 tracking-[4px] text-sm"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Welcome, Officer Banu
          </p>
        </motion.div>
      </motion.div>
    )
  }

  return (
    <motion.div
      className={`fixed inset-0 bg-black flex flex-col items-center justify-center px-4 overflow-hidden ${shake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
      style={{ zIndex: 50 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
          20%, 40%, 60%, 80% { transform: translateX(4px); }
        }
      `}</style>

      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.03)_0%,transparent_70%)]" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-8 md:mb-12"
      >
        <h1 className="text-lg md:text-2xl text-[var(--color-gold)] tracking-[8px] md:tracking-[12px] mb-2"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          MORIARTY INVESTIGATION
        </h1>
        <p className="text-[var(--color-gold)]/40 tracking-[6px] text-xs md:text-sm"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          EXAMINATION
        </p>
      </motion.div>

      {/* Progress bar */}
      <div className="w-full max-w-lg mb-8">
        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[var(--color-gold-dark)] to-[var(--color-gold)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-[var(--color-ivory)]/30"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          <span>Question {currentQ + 1} of {QUESTIONS.length}</span>
          <span>Score: {score}</span>
        </div>
      </div>

      {/* Timer */}
      <motion.div
        className="mb-6 relative"
        animate={timeLeft <= 5 ? {
          scale: [1, 1.1, 1],
          transition: { repeat: Infinity, duration: 0.5 }
        } : {}}
      >
        <svg viewBox="0 0 80 80" className="w-16 h-16 md:w-20 md:h-20">
          <circle cx="40" cy="40" r="35" fill="none" stroke="rgba(201,168,76,0.1)" strokeWidth="2" />
          <circle
            cx="40" cy="40" r="35"
            fill="none"
            stroke={timeLeft <= 5 ? '#8b0000' : '#c9a84c'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={220}
            strokeDashoffset={220 - (220 * timeLeft) / 30}
            transform="rotate(-90 40 40)"
            style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.3s' }}
          />
          <text x="40" y="42" textAnchor="middle" dominantBaseline="central"
            fill={timeLeft <= 5 ? '#8b0000' : '#c9a84c'}
            fontSize="16" fontFamily="Cinzel, serif" fontWeight="600"
          >
            {timeLeft}
          </text>
        </svg>
      </motion.div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl relative"
        >
          <div className="text-center mb-8">
            <h2 className="text-xl md:text-2xl text-[var(--color-ivory)] leading-relaxed"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              {question.question}
            </h2>
          </div>

          {/* Options */}
          <div className="grid gap-3 md:gap-4">
            {question.options.map((opt, i) => {
              let borderColor = 'border-[var(--color-gold)]/20'
              let bgColor = 'bg-black/40'
              let textColor = 'text-[var(--color-ivory)]/80'

              if (feedback) {
                if (i === question.correct) {
                  borderColor = 'border-emerald-500'
                  bgColor = 'bg-emerald-500/10'
                  textColor = 'text-emerald-400'
                } else if (i === selected && i !== question.correct) {
                  borderColor = 'border-red-800'
                  bgColor = 'bg-red-900/10'
                  textColor = 'text-red-400'
                }
              }

              return (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => handleAnswer(i)}
                  disabled={!!feedback}
                  className={`w-full text-left px-6 py-4 rounded border ${borderColor} ${bgColor} ${textColor}
                    backdrop-blur-sm transition-all duration-300
                    ${!feedback ? 'hover:border-[var(--color-gold)]/60 hover:bg-[var(--color-gold)]/5 hover:translate-x-2' : ''}
                    disabled:cursor-default`}
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem' }}
                >
                  <span className="text-[var(--color-gold)]/40 mr-3 text-sm" style={{ fontFamily: 'Cinzel, serif' }}>
                    {String.fromCharCode(65 + i)}.
                  </span>
                  {opt}
                </motion.button>
              )
            })}
          </div>

          {/* Particle burst on answer */}
          <ParticleBurst active={!!feedback} type={feedback} />
        </motion.div>
      </AnimatePresence>

      {/* Feedback text */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mt-6 text-center tracking-[4px] text-sm ${
              feedback === 'correct' ? 'text-[var(--color-gold)]' : 'text-red-600'
            }`}
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            {feedback === 'correct' ? '✦ CORRECT ✦' : '✗ INCORRECT ✗'}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
