import { useState, useEffect, useRef, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import OpeningSequence from './components/OpeningSequence'
import EntryExamination from './components/EntryExamination'
import TransitionSequence from './components/TransitionSequence'
import Chapter1 from './components/Chapter1'
import Chapter2 from './components/Chapter2'
import Chapter3 from './components/Chapter3'
import Chapter4 from './components/Chapter4'
import Chapter5 from './components/Chapter5'
import Chapter6 from './components/Chapter6'
import Chapter7 from './components/Chapter7'
import FinalTrial from './components/FinalTrial'
import GrandFinale from './components/GrandFinale'
import ModelReveal from './components/ModelReveal'
import AudioManager from './components/AudioManager'
import FogOverlay from './components/FogOverlay'
import RainEffect from './components/RainEffect'
import GoldParticles from './components/GoldParticles'
import NavigationDots from './components/NavigationDots'

const PHASES = [
  'opening',
  'examination',
  'transition',
  'chapter1',
  'chapter2',
  'chapter3',
  'chapter4',
  'chapter5',
  'chapter6',
  'chapter7',
  'trial',
  'finale',
  'model'
]

function App() {
  const [currentPhase, setCurrentPhase] = useState('opening')
  const [audioEnabled, setAudioEnabled] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const containerRef = useRef(null)

  const handleUserInteraction = useCallback(() => {
    if (!hasInteracted) {
      setHasInteracted(true)
    }
  }, [hasInteracted])

  useEffect(() => {
    window.addEventListener('click', handleUserInteraction, { once: true })
    return () => window.removeEventListener('click', handleUserInteraction)
  }, [handleUserInteraction])

  const goToPhase = useCallback((phase) => {
    setCurrentPhase(phase)
    window.scrollTo(0, 0)
  }, [])

  const nextPhase = useCallback(() => {
    const idx = PHASES.indexOf(currentPhase)
    if (idx < PHASES.length - 1) {
      goToPhase(PHASES[idx + 1])
    }
  }, [currentPhase, goToPhase])

  const currentIndex = PHASES.indexOf(currentPhase)
  const showNavDots = currentIndex >= 3 // Show nav after transition

  return (
    <div ref={containerRef} className="min-h-screen bg-[var(--color-dark)] relative">
      {/* Global Effects */}
      <FogOverlay />
      {currentIndex >= 3 && <RainEffect />}
      {currentIndex >= 3 && <GoldParticles />}

      {/* Audio Controls */}
      <AudioManager
        enabled={audioEnabled}
        onToggle={() => setAudioEnabled(!audioEnabled)}
        phase={currentPhase}
        hasInteracted={hasInteracted}
      />

      {/* Navigation */}
      {showNavDots && (
        <NavigationDots
          phases={PHASES.slice(3)}
          currentPhase={currentPhase}
          onNavigate={goToPhase}
        />
      )}

      {/* Phase Renderer */}
      <AnimatePresence mode="wait">
        {currentPhase === 'opening' && (
          <OpeningSequence key="opening" onComplete={nextPhase} audioEnabled={audioEnabled} />
        )}
        {currentPhase === 'examination' && (
          <EntryExamination key="exam" onComplete={nextPhase} audioEnabled={audioEnabled} />
        )}
        {currentPhase === 'transition' && (
          <TransitionSequence key="transition" onComplete={nextPhase} audioEnabled={audioEnabled} />
        )}
        {currentPhase === 'chapter1' && (
          <Chapter1 key="ch1" onComplete={nextPhase} />
        )}
        {currentPhase === 'chapter2' && (
          <Chapter2 key="ch2" onComplete={nextPhase} />
        )}
        {currentPhase === 'chapter3' && (
          <Chapter3 key="ch3" onComplete={nextPhase} />
        )}
        {currentPhase === 'chapter4' && (
          <Chapter4 key="ch4" onComplete={nextPhase} />
        )}
        {currentPhase === 'chapter5' && (
          <Chapter5 key="ch5" onComplete={nextPhase} />
        )}
        {currentPhase === 'chapter6' && (
          <Chapter6 key="ch6" onComplete={nextPhase} />
        )}
        {currentPhase === 'chapter7' && (
          <Chapter7 key="ch7" onComplete={nextPhase} />
        )}
        {currentPhase === 'trial' && (
          <FinalTrial key="trial" onComplete={nextPhase} />
        )}
        {currentPhase === 'finale' && (
          <GrandFinale key="finale" onComplete={nextPhase} />
        )}
        {currentPhase === 'model' && (
          <ModelReveal key="model" />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
