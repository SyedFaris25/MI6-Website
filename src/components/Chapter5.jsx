import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NOTEBOOK_PAGES = [
  {
    title: 'First Observations',
    date: 'Day 1 of Investigation',
    notes: [
      'Upon first encounter with the subject, I was struck by an immediate sense of depth. This is not a surface-level individual.',
      'His composure is remarkable — not rehearsed, but natural. Years of field experience have taught me to distinguish the two.',
      'There is a quiet confidence about him that does not seek validation. A rare trait, especially in subjects of this age.',
      'Initial assessment: This investigation may prove to be the most significant case of my career.',
    ],
    marginNote: 'Extraordinary first impression — proceed with careful observation.',
  },
  {
    title: 'Deepening Analysis',
    date: 'Day 7 of Investigation',
    notes: [
      'Seven days into observation and the subject continues to defy expectations. Every interaction reveals another layer.',
      'His intelligence is not merely academic — it is practical, emotional, and deeply intuitive.',
      'I have observed him navigate complex situations with a grace that experienced diplomats would envy.',
      'The consistency of his character across different contexts is perhaps the most remarkable finding thus far.',
    ],
    marginNote: 'Consistency is the hallmark of genuine character.',
  },
  {
    title: 'Character Verification',
    date: 'Day 14 of Investigation',
    notes: [
      'All standard verification protocols have been completed. Results are unprecedented.',
      'Integrity markers: Maximum rating across all categories.',
      'The subject appears to have no deceptive layer whatsoever — what you see is genuinely what you get.',
      'This level of authenticity in a case subject is something I have never before documented.',
      'I find myself not just investigating, but genuinely admiring the subject of this case.',
    ],
    marginNote: 'Authenticity confirmed. Adjusting threat level to: NONE.',
  },
  {
    title: 'Personal Reflections',
    date: 'Day 21 of Investigation',
    notes: [
      'In all my years as an investigation officer, I have encountered many subjects. None quite like this.',
      'Syed Faris represents something rare in our line of work — a genuinely good human being.',
      'His impact on those around him is measurable and consistently positive.',
      'I am beginning to understand why MI6 flagged this case as "unusual significance."',
      'The significance is not in any danger, but in the extraordinary nature of the individual.',
    ],
    marginNote: 'This case has changed my perspective. Some mysteries are beautiful ones.',
  },
  {
    title: 'Extended Observations',
    date: 'Day 30 of Investigation',
    notes: [
      'One month of investigation complete. My files grow thicker by the day — not with concerns, but with admiration.',
      'The subject demonstrates a level of emotional intelligence that makes him invaluable to any organization or relationship.',
      'His dreams and ambitions are noble, practical, and achievable given his demonstrated capabilities.',
      'Recommending continued observation — not for security purposes, but because this case deserves thorough documentation.',
    ],
    marginNote: 'Request: Extend investigation timeline indefinitely.',
  },
]

function NotebookPage({ page, isActive }) {
  const [visibleNotes, setVisibleNotes] = useState(0)

  useEffect(() => {
    if (!isActive) {
      setVisibleNotes(0)
      return
    }
    const timer = setInterval(() => {
      setVisibleNotes(prev => {
        if (prev >= page.notes.length) {
          clearInterval(timer)
          return prev
        }
        return prev + 1
      })
    }, 800)
    return () => clearInterval(timer)
  }, [isActive, page.notes.length])

  return (
    <motion.div
      initial={{ opacity: 0, rotateY: -15 }}
      animate={{ opacity: isActive ? 1 : 0, rotateY: isActive ? 0 : 15 }}
      transition={{ duration: 0.8 }}
      className="relative w-full"
      style={{ perspective: '1200px' }}
    >
      {/* Notebook page */}
      <div className="relative bg-gradient-to-br from-[#0f0e0a] to-[#0a0908] border border-[var(--color-gold)]/15 p-6 md:p-10 rounded-sm"
        style={{
          boxShadow: '0 10px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(201,168,76,0.05)',
          minHeight: '450px',
        }}
      >
        {/* Notebook lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-sm">
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className="w-full h-px bg-[var(--color-gold)]/[0.03]"
              style={{ position: 'absolute', top: `${(i + 1) * 5}%` }}
            />
          ))}
          {/* Red margin line */}
          <div className="absolute top-0 bottom-0 w-px bg-red-900/20" style={{ left: '15%' }} />
        </div>

        {/* Date */}
        <div className="mb-6 pb-3 border-b border-[var(--color-gold)]/10">
          <p className="text-[var(--color-gold)]/30 text-xs tracking-[4px]"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            {page.date}
          </p>
        </div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl text-[var(--color-gold)] mb-6 italic"
          style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
        >
          {page.title}
        </h3>

        {/* Notes with ink effect */}
        <div className="space-y-4 pl-0 md:pl-[16%]">
          {page.notes.map((note, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, filter: 'blur(4px)' }}
              animate={{
                opacity: i < visibleNotes ? 1 : 0,
                filter: i < visibleNotes ? 'blur(0px)' : 'blur(4px)',
              }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Ink spreading effect */}
              {i === visibleNotes - 1 && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.8 }}
                  className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-[var(--color-gold)]/20 to-transparent"
                />
              )}
              <p className="text-[var(--color-ivory)]/60 leading-relaxed"
                style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.05rem' }}
              >
                {note}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Margin note */}
        <AnimatePresence>
          {visibleNotes >= page.notes.length && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute top-24 left-3 w-[13%] hidden md:block"
            >
              <p className="text-[var(--color-gold)]/30 text-[10px] leading-relaxed transform -rotate-2"
                style={{ fontFamily: 'Dancing Script, cursive' }}
              >
                {page.marginNote}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Page corner */}
        <div className="absolute bottom-0 right-0 w-8 h-8">
          <div className="absolute bottom-0 right-0 w-0 h-0 border-l-[32px] border-l-transparent border-b-[32px] border-b-[var(--color-gold)]/5" />
        </div>
      </div>
    </motion.div>
  )
}

export default function Chapter5({ onComplete }) {
  const [currentPage, setCurrentPage] = useState(0)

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
          CHAPTER V
        </p>
        <h1 className="text-2xl md:text-5xl text-[var(--color-gold)] tracking-[4px] md:tracking-[6px] glow-text"
          style={{ fontFamily: 'Cinzel, serif', fontWeight: 700 }}
        >
          CONSULTING DETECTIVE NOTES
        </h1>
        <div className="victorian-divider">
          <span className="ornament">⬥</span>
        </div>
        <p className="text-[var(--color-ivory)]/30 text-sm italic"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Personal observations of Officer Banu
        </p>
      </motion.div>

      {/* Notebook */}
      <div className="w-full max-w-3xl">
        <AnimatePresence mode="wait">
          <NotebookPage
            key={currentPage}
            page={NOTEBOOK_PAGES[currentPage]}
            isActive={true}
          />
        </AnimatePresence>

        {/* Page navigation */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
            disabled={currentPage === 0}
            className="px-6 py-2 border border-[var(--color-gold)]/20 text-[var(--color-gold)]/60 text-sm tracking-[3px]
              hover:bg-[var(--color-gold)]/5 disabled:opacity-20 disabled:cursor-default transition-all"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            ◂ Prev Page
          </button>

          <div className="flex gap-2">
            {NOTEBOOK_PAGES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === currentPage
                    ? 'bg-[var(--color-gold)] scale-125'
                    : i < currentPage
                    ? 'bg-[var(--color-gold)]/30'
                    : 'bg-[var(--color-gold)]/10'
                }`}
              />
            ))}
          </div>

          {currentPage < NOTEBOOK_PAGES.length - 1 ? (
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              className="px-6 py-2 border border-[var(--color-gold)]/20 text-[var(--color-gold)]/60 text-sm tracking-[3px]
                hover:bg-[var(--color-gold)]/5 transition-all"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Next Page ▸
            </button>
          ) : (
            <button
              onClick={onComplete}
              className="px-6 py-2 border border-[var(--color-gold)]/40 text-[var(--color-gold)] text-sm tracking-[3px]
                hover:bg-[var(--color-gold)]/10 transition-all"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Continue ▸
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
