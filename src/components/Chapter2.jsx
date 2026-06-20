import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PROFILE_DATA = {
  name: 'Syed Faris',
  codename: 'Subject 221B',
  personality: [
    'Exceptionally intelligent and quick-witted',
    'Reserved yet deeply observant',
    'Natural leader with quiet authority',
    'Possesses an unshakable moral compass',
    'Displays a rare combination of strength and sensitivity',
  ],
  strengths: [
    'Analytical thinking under pressure',
    'Ability to inspire trust and loyalty',
    'Strategic planning and execution',
    'Emotional intelligence beyond measure',
    'Unwavering determination',
  ],
  characteristics: [
    'Calm demeanor that masks profound depth',
    'Eyes that observe everything, reveal nothing',
    'A presence that commands attention without demanding it',
    'Speaks with precision and purpose',
    'Moves through the world with quiet confidence',
  ],
  interests: [
    'The pursuit of knowledge across all disciplines',
    'Understanding the complexities of human nature',
    'Solving puzzles both intellectual and emotional',
    'Exploring the boundaries of possibility',
    'Cultivating meaningful connections',
  ],
  talents: [
    'Master of deductive reasoning',
    'Exceptional communicator',
    'Natural diplomat and mediator',
    'Creative problem solver',
    'Intuitive understanding of systems',
  ],
  behavioral: [
    'Subject demonstrates unusual consistency in character',
    'Exhibits no deceptive patterns — a rarity in our records',
    'Loyalty metrics are off the established scale',
    'Adapts seamlessly to any social environment',
    'Maintains composure in situations that would break lesser individuals',
  ],
  specialNotes: 'This subject represents the most compelling case this division has encountered. Further investigation reveals layers of depth that continue to defy conventional profiling. Chief Officer Banu has been assigned due to the exceptional nature of this case.',
}

function ProfilePage({ data, pageNum, isActive }) {
  return (
    <motion.div
      initial={{ opacity: 0, rotateY: -10 }}
      animate={{ opacity: isActive ? 1 : 0, rotateY: isActive ? 0 : 10 }}
      transition={{ duration: 0.8 }}
      className="w-full"
    >
      <div className="relative bg-gradient-to-b from-[#0f0f0f] to-[#0a0a0a] border border-[var(--color-gold)]/20 p-6 md:p-10 rounded-sm min-h-[400px]"
        style={{ boxShadow: '0 10px 40px rgba(0,0,0,0.4)' }}
      >
        {/* Inner border */}
        <div className="absolute inset-2 border border-[var(--color-gold)]/5 pointer-events-none rounded-sm" />

        {/* Page corner fold */}
        <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden">
          <div className="absolute top-0 right-0 w-0 h-0 border-l-[48px] border-l-transparent border-t-[48px] border-t-[var(--color-gold)]/10" />
        </div>

        {/* Page number */}
        <div className="absolute bottom-4 right-6 text-[var(--color-gold)]/20 text-xs"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          Page {pageNum}
        </div>

        {data}
      </div>
    </motion.div>
  )
}

export default function Chapter2({ onComplete }) {
  const [currentPage, setCurrentPage] = useState(0)

  const pages = [
    // Page 1: Basic Info
    <div key="p1">
      <div className="text-center mb-8">
        <p className="text-[var(--color-gold)]/30 tracking-[6px] text-xs mb-2"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          INTELLIGENCE DOSSIER
        </p>
        <h3 className="text-2xl md:text-3xl text-[var(--color-gold)] tracking-[4px] mb-1"
          style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}
        >
          {PROFILE_DATA.name}
        </h3>
        <p className="text-[var(--color-ivory)]/30 text-sm tracking-[4px]"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          {PROFILE_DATA.codename}
        </p>
      </div>
      <div className="victorian-divider py-2">
        <span className="ornament text-sm">✦</span>
      </div>
      <div className="mt-6">
        <h4 className="text-[var(--color-gold)]/60 tracking-[4px] text-xs mb-4"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          PERSONALITY PROFILE
        </h4>
        {PROFILE_DATA.personality.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.2 }}
            className="flex items-start gap-3 mb-3"
          >
            <span className="text-[var(--color-gold)]/40 mt-1">◆</span>
            <span className="text-[var(--color-ivory)]/80 text-sm md:text-base leading-relaxed"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              {item}
            </span>
          </motion.div>
        ))}
      </div>
    </div>,

    // Page 2: Strengths
    <div key="p2">
      <h4 className="text-[var(--color-gold)]/60 tracking-[4px] text-xs mb-6"
        style={{ fontFamily: 'Cinzel, serif' }}
      >
        DOCUMENTED STRENGTHS
      </h4>
      {PROFILE_DATA.strengths.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.2 }}
          className="flex items-start gap-3 mb-4 pb-4 border-b border-[var(--color-gold)]/5"
        >
          <span className="text-[var(--color-gold)] text-sm shrink-0 w-6 text-right"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            {String.fromCharCode(8544 + i)}
          </span>
          <span className="text-[var(--color-ivory)]/80 text-sm md:text-base leading-relaxed"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            {item}
          </span>
        </motion.div>
      ))}
      <div className="mt-6">
        <h4 className="text-[var(--color-gold)]/60 tracking-[4px] text-xs mb-4"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          KEY CHARACTERISTICS
        </h4>
        {PROFILE_DATA.characteristics.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 + i * 0.15 }}
            className="flex items-start gap-3 mb-3"
          >
            <span className="text-[var(--color-gold)]/30 mt-1 text-xs">▸</span>
            <span className="text-[var(--color-ivory)]/70 text-sm leading-relaxed italic"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              {item}
            </span>
          </motion.div>
        ))}
      </div>
    </div>,

    // Page 3: Interests & Talents
    <div key="p3">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h4 className="text-[var(--color-gold)]/60 tracking-[4px] text-xs mb-4"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            KNOWN INTERESTS
          </h4>
          {PROFILE_DATA.interests.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.2 }}
              className="mb-3 pl-4 border-l border-[var(--color-gold)]/20"
            >
              <span className="text-[var(--color-ivory)]/70 text-sm leading-relaxed"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {item}
              </span>
            </motion.div>
          ))}
        </div>
        <div>
          <h4 className="text-[var(--color-gold)]/60 tracking-[4px] text-xs mb-4"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            DOCUMENTED TALENTS
          </h4>
          {PROFILE_DATA.talents.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.2 }}
              className="mb-3 pl-4 border-l border-emerald-700/30"
            >
              <span className="text-[var(--color-ivory)]/70 text-sm leading-relaxed"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {item}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>,

    // Page 4: Behavioral Analysis & Special Notes
    <div key="p4">
      <h4 className="text-[var(--color-gold)]/60 tracking-[4px] text-xs mb-6"
        style={{ fontFamily: 'Cinzel, serif' }}
      >
        BEHAVIORAL ANALYSIS
      </h4>
      {PROFILE_DATA.behavioral.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 + i * 0.25 }}
          className="mb-4 p-3 bg-[var(--color-gold)]/[0.02] border-l-2 border-[var(--color-gold)]/20"
        >
          <span className="text-[var(--color-ivory)]/70 text-sm leading-relaxed"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            {item}
          </span>
        </motion.div>
      ))}

      <div className="mt-8 pt-6 border-t border-[var(--color-gold)]/10">
        <h4 className="text-[var(--color-gold)]/60 tracking-[4px] text-xs mb-4"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          SPECIAL NOTES — OFFICER EYES ONLY
        </h4>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-[var(--color-ivory)]/60 leading-relaxed italic"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          {PROFILE_DATA.specialNotes}
        </motion.p>
      </div>

      {/* Wax seal */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.5, type: 'spring' }}
        className="flex justify-end mt-6"
      >
        <div className="wax-seal text-[7px]">SECRET</div>
      </motion.div>
    </div>,
  ]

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
        className="text-center mb-12"
      >
        <p className="text-[var(--color-gold)]/40 tracking-[8px] text-xs mb-2"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          CHAPTER II
        </p>
        <h1 className="text-3xl md:text-5xl text-[var(--color-gold)] tracking-[6px] glow-text"
          style={{ fontFamily: 'Cinzel, serif', fontWeight: 700 }}
        >
          SUBJECT PROFILE
        </h1>
        <div className="victorian-divider">
          <span className="ornament">⬥</span>
        </div>
      </motion.div>

      {/* Page content */}
      <div className="w-full max-w-3xl">
        <AnimatePresence mode="wait">
          <ProfilePage
            key={currentPage}
            data={pages[currentPage]}
            pageNum={currentPage + 1}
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
            ◂ Prev
          </button>

          {/* Page indicators */}
          <div className="flex gap-2">
            {pages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === currentPage
                    ? 'bg-[var(--color-gold)] scale-125'
                    : 'bg-[var(--color-gold)]/20 hover:bg-[var(--color-gold)]/40'
                }`}
              />
            ))}
          </div>

          {currentPage < pages.length - 1 ? (
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              className="px-6 py-2 border border-[var(--color-gold)]/20 text-[var(--color-gold)]/60 text-sm tracking-[3px]
                hover:bg-[var(--color-gold)]/5 transition-all"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Next ▸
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
