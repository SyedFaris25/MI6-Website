import { motion } from 'framer-motion'

const phaseLabels = {
  chapter1: 'I',
  chapter2: 'II',
  chapter3: 'III',
  chapter4: 'IV',
  chapter5: 'V',
  chapter6: 'VI',
  chapter7: 'VII',
  trial: '⚖',
  finale: '✦',
  model: '◆',
}

export default function NavigationDots({ phases, currentPhase, onNavigate }) {
  return (
    <motion.nav
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-3"
      id="chapter-navigation"
    >
      {phases.map((phase) => {
        const isActive = phase === currentPhase
        const idx = phases.indexOf(phase)
        const currentIdx = phases.indexOf(currentPhase)
        const isPast = idx < currentIdx

        return (
          <button
            key={phase}
            onClick={() => onNavigate(phase)}
            className={`group relative flex items-center justify-center transition-all duration-300 ${
              isActive
                ? 'w-8 h-8'
                : 'w-5 h-5 hover:w-6 hover:h-6'
            }`}
            title={phase}
            id={`nav-${phase}`}
          >
            <span
              className={`block rounded-full border transition-all duration-300 ${
                isActive
                  ? 'w-full h-full border-[var(--color-gold)] bg-[var(--color-gold)]/20 shadow-[0_0_10px_rgba(201,168,76,0.3)]'
                  : isPast
                  ? 'w-full h-full border-[var(--color-gold)]/50 bg-[var(--color-gold)]/10'
                  : 'w-full h-full border-white/20 bg-white/5'
              }`}
            />
            <span
              className={`absolute text-[8px] font-[var(--font-heading)] tracking-wider transition-all ${
                isActive
                  ? 'text-[var(--color-gold)] font-bold'
                  : isPast
                  ? 'text-[var(--color-gold)]/50'
                  : 'text-white/30'
              }`}
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              {phaseLabels[phase] || '•'}
            </span>
            {/* Tooltip */}
            <span className="absolute right-full mr-3 px-2 py-1 text-[10px] bg-black/80 border border-[var(--color-gold)]/20 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-[var(--color-gold)]/80"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              {phase.replace('chapter', 'Chapter ')}
            </span>
          </button>
        )
      })}
      {/* Connecting line */}
      <div className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--color-gold)]/10 to-transparent -z-10" />
    </motion.nav>
  )
}
