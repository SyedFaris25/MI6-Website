import { useEffect, useRef, useState } from 'react'

export default function AudioManager({ enabled, onToggle, phase, hasInteracted }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioContextRef = useRef(null)
  const oscillatorsRef = useRef([])
  const gainNodeRef = useRef(null)
  const tickIntervalRef = useRef(null)

  useEffect(() => {
    if (!enabled || !hasInteracted) {
      // Stop all audio
      if (tickIntervalRef.current) {
        clearInterval(tickIntervalRef.current)
        tickIntervalRef.current = null
      }
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        oscillatorsRef.current.forEach(osc => {
          try { osc.stop() } catch(e) {}
        })
        oscillatorsRef.current = []
      }
      setIsPlaying(false)
      return
    }

    // Create ambient audio using Web Audio API
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      const ctx = new AudioContext()
      audioContextRef.current = ctx

      const masterGain = ctx.createGain()
      masterGain.gain.value = 0.08
      masterGain.connect(ctx.destination)
      gainNodeRef.current = masterGain

      // Deep ambient drone
      const drone = ctx.createOscillator()
      drone.type = 'sine'
      drone.frequency.value = 55 // A1 - deep rumble
      const droneGain = ctx.createGain()
      droneGain.gain.value = 0.3
      drone.connect(droneGain)
      droneGain.connect(masterGain)
      drone.start()
      oscillatorsRef.current.push(drone)

      // Eerie harmonic
      const harmonic = ctx.createOscillator()
      harmonic.type = 'sine'
      harmonic.frequency.value = 165 // E3
      const harmonicGain = ctx.createGain()
      harmonicGain.gain.value = 0.08
      harmonic.connect(harmonicGain)
      harmonicGain.connect(masterGain)
      harmonic.start()
      oscillatorsRef.current.push(harmonic)

      // Subtle fifth
      const fifth = ctx.createOscillator()
      fifth.type = 'sine'
      fifth.frequency.value = 82.5 // E2
      const fifthGain = ctx.createGain()
      fifthGain.gain.value = 0.12
      fifth.connect(fifthGain)
      fifthGain.connect(masterGain)
      fifth.start()
      oscillatorsRef.current.push(fifth)

      // LFO for movement
      const lfo = ctx.createOscillator()
      lfo.type = 'sine'
      lfo.frequency.value = 0.1
      const lfoGain = ctx.createGain()
      lfoGain.gain.value = 3
      lfo.connect(lfoGain)
      lfoGain.connect(drone.frequency)
      lfo.start()
      oscillatorsRef.current.push(lfo)

      // Clock tick effect
      if (phase === 'opening' || phase === 'examination') {
        tickIntervalRef.current = setInterval(() => {
          if (ctx.state === 'closed') return
          const tick = ctx.createOscillator()
          tick.type = 'square'
          tick.frequency.value = 800
          const tickGain = ctx.createGain()
          tickGain.gain.value = 0.04
          tickGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)
          tick.connect(tickGain)
          tickGain.connect(masterGain)
          tick.start(ctx.currentTime)
          tick.stop(ctx.currentTime + 0.05)
        }, 1000)
      }

      setIsPlaying(true)
    } catch(e) {
      console.warn('Audio not supported:', e)
    }

    return () => {
      if (tickIntervalRef.current) {
        clearInterval(tickIntervalRef.current)
        tickIntervalRef.current = null
      }
      oscillatorsRef.current.forEach(osc => {
        try { osc.stop() } catch(e) {}
      })
      oscillatorsRef.current = []
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        try { audioContextRef.current.close() } catch(e) {}
      }
    }
  }, [enabled, hasInteracted, phase])

  return (
    <button
      onClick={onToggle}
      className="fixed top-6 right-6 z-50 w-12 h-12 rounded-full border border-[var(--color-gold)] bg-black/60 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:bg-[var(--color-gold)]/20 hover:scale-110 group"
      title={enabled ? 'Mute Audio' : 'Enable Audio'}
      id="audio-toggle"
    >
      {enabled ? (
        <svg className="w-5 h-5 text-[var(--color-gold)] group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
          <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
        </svg>
      ) : (
        <svg className="w-5 h-5 text-[var(--color-gold)]/50 group-hover:text-[var(--color-gold)] transition-colors" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
        </svg>
      )}
      {/* Pulse ring when playing */}
      {enabled && isPlaying && (
        <span className="absolute inset-0 rounded-full border border-[var(--color-gold)]/30 animate-ping" />
      )}
    </button>
  )
}
