import { useEffect, useRef } from 'react'

export default function FogOverlay() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const fogParticles = []
    for (let i = 0; i < 25; i++) {
      fogParticles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 300 + 150,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.1,
        opacity: Math.random() * 0.04 + 0.01,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      fogParticles.forEach(p => {
        ctx.beginPath()
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius)
        gradient.addColorStop(0, `rgba(200, 200, 210, ${p.opacity})`)
        gradient.addColorStop(1, 'rgba(200, 200, 210, 0)')
        ctx.fillStyle = gradient
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()

        p.x += p.speedX
        p.y += p.speedY
        if (p.x > canvas.width + p.radius) p.x = -p.radius
        if (p.x < -p.radius) p.x = canvas.width + p.radius
        if (p.y > canvas.height + p.radius) p.y = -p.radius
        if (p.y < -p.radius) p.y = canvas.height + p.radius
      })
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 5 }}
    />
  )
}
