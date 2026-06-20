import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function GrandFinale({ onComplete }) {
  const [stage, setStage] = useState(0)
  // 0 = fade to black, 1 = fog, 2 = clock strikes, 3 = case closed, 4 = success, 5 = truth recorded
  const canvasRef = useRef(null)

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 2000),
      setTimeout(() => setStage(2), 4000),
      setTimeout(() => setStage(3), 7000),
      setTimeout(() => setStage(4), 10000),
      setTimeout(() => setStage(5), 13000),
      setTimeout(onComplete, 17000),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  // Gold particle canvas
  useEffect(() => {
    if (stage < 2) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = []
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: canvas.height + Math.random() * 100,
        size: Math.random() * 4 + 1,
        speedY: -(Math.random() * 1.5 + 0.5),
        speedX: (Math.random() - 0.5) * 0.8,
        opacity: Math.random() * 0.8 + 0.2,
        pulse: Math.random() * Math.PI * 2,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.pulse += 0.03
        const glow = 0.5 + 0.5 * Math.sin(p.pulse)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(201, 168, 76, ${p.opacity * glow})`
        ctx.fill()

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(201, 168, 76, ${p.opacity * glow * 0.1})`
        ctx.fill()

        p.y += p.speedY
        p.x += p.speedX
        if (p.y < -20) {
          p.y = canvas.height + 20
          p.x = Math.random() * canvas.width
        }
      })
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => cancelAnimationFrame(animId)
  }, [stage])

  return (
    <motion.div
      className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden"
      style={{ zIndex: 50 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 2 }}
    >
      {/* Gold particles canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 2 }}
      />

      {/* Fog effect */}
      <AnimatePresence>
        {stage >= 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            className="absolute inset-0"
            style={{ zIndex: 1 }}
          >
            {Array.from({ length: 8 }, (_, i) => (
              <div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: `${300 + Math.random() * 400}px`,
                  height: `${200 + Math.random() * 300}px`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  background: 'radial-gradient(ellipse, rgba(200,200,210,0.3), transparent)',
                  animation: `fogMove ${20 + Math.random() * 20}s linear infinite`,
                  animationDelay: `${-Math.random() * 20}s`,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clock tower strikes */}
      <AnimatePresence>
        {stage === 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 2 }}
            className="text-center z-10"
          >
            {/* Clock tower silhouette */}
            <svg viewBox="0 0 200 400" className="w-24 md:w-32 mx-auto mb-8 opacity-30">
              <rect x="70" y="50" width="60" height="350" fill="none" stroke="#c9a84c" strokeWidth="1" />
              <polygon points="60,50 100,0 140,50" fill="none" stroke="#c9a84c" strokeWidth="1" />
              <circle cx="100" cy="120" r="25" fill="none" stroke="#c9a84c" strokeWidth="1.5" />
              {/* Clock hands pointing to 12 */}
              <line x1="100" y1="120" x2="100" y2="100" stroke="#c9a84c" strokeWidth="2" />
              <line x1="100" y1="120" x2="100" y2="105" stroke="#c9a84c" strokeWidth="1.5" />
            </svg>
            <motion.p
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: 11, ease: 'easeInOut' }}
              className="text-[var(--color-gold)]/40 tracking-[8px] text-sm"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              ✦ MIDNIGHT ✦
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CASE CLOSED */}
      <AnimatePresence>
        {stage === 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 2, ease: [0.43, 0.13, 0.23, 0.96] }}
            className="text-center z-10"
          >
            <h1
              className="text-5xl md:text-8xl lg:text-9xl text-[var(--color-gold)] tracking-[12px] md:tracking-[20px] glow-text"
              style={{
                fontFamily: 'Cinzel, serif',
                fontWeight: 900,
                textShadow: '0 0 40px rgba(201,168,76,0.3), 0 0 80px rgba(201,168,76,0.1)',
              }}
            >
              CASE CLOSED
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Investigation Successfully Completed */}
      <AnimatePresence>
        {stage === 4 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="text-center z-10"
          >
            <div className="victorian-divider mb-6">
              <span className="ornament text-[var(--color-gold)]">⬥</span>
            </div>
            <h2
              className="text-2xl md:text-4xl text-[var(--color-ivory)]/70 tracking-[6px] md:tracking-[10px]"
              style={{ fontFamily: 'Cinzel, serif', fontWeight: 600 }}
            >
              INVESTIGATION SUCCESSFULLY COMPLETED
            </h2>
            <div className="victorian-divider mt-6">
              <span className="ornament text-[var(--color-gold)]">⬥</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* The Truth Has Been Recorded */}
      <AnimatePresence>
        {stage === 5 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="text-center z-10"
          >
            <p className="text-xl md:text-3xl text-[var(--color-ivory)]/50 tracking-[6px] italic"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              "The Truth Has Been Recorded"
            </p>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '200px' }}
              transition={{ delay: 1, duration: 2 }}
              className="h-px bg-gradient-to-r from-transparent via-[var(--color-gold)]/30 to-transparent mx-auto mt-8"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        whileHover={{ opacity: 1 }}
        onClick={onComplete}
        className="absolute bottom-8 right-8 z-30 text-[var(--color-gold)]/40 text-xs tracking-[4px] uppercase hover:text-[var(--color-gold)] transition-colors"
        style={{ fontFamily: 'Cinzel, serif' }}
      >
        Skip ▸
      </motion.button>
    </motion.div>
  )
}
