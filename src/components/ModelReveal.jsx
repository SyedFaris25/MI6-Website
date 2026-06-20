import { useState, useEffect, useRef, Suspense, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Float, Stars, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

// Descriptions for the target hover zones
const HOVER_INFOS = {
  eyes: {
    title: 'OCULAR ANALYSIS',
    text: 'Intense crimson eyes. Sharp, calculating, and holding an unshakeable resolve typical of a master consultant.'
  },
  face: {
    title: 'FACIAL DEDUCTION',
    text: 'A calm, serene expression that betrays no panic. High intelligence markers visible in the structural symmetry.'
  },
  coat: {
    title: 'TACTILE EVIDENCE',
    text: 'Double-breasted London tailored coat. Deep crimson wool. Impeccably kept, indicating aristocratic standing.'
  },
  hands: {
    title: 'ANATOMICAL FINDING',
    text: 'Steady hands with no tremors. Subtle calluses indicating handling of fine instruments, watches, and fountain pens.'
  }
}

// 3D Character Model component
function WilliamModel({ activePart, onHoverPart, onClickPart }) {
  const { scene } = useGLTF('/model.glb')
  const modelRef = useRef()

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
        // Apply PBR Materials
        if (child.material) {
          child.material.roughness = 0.35
          child.material.metalness = 0.65
          child.material.needsUpdate = true
        }
      }
    })
  }, [scene])

  // Breathing and idle animation
  useFrame((state) => {
    if (modelRef.current) {
      // Gentle breathing scale and translation
      const breathe = Math.sin(state.clock.elapsedTime * 1.6)
      modelRef.current.position.y = -0.5 + breathe * 0.01
      
      // Gentle idle sway
      modelRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.04
      modelRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.3) * 0.008
    }
  })

  // Determine hovered part based on Y position of hit point
  const handlePointerMove = (e) => {
    e.stopPropagation()
    // Local height adjustment relative to pedestal
    const localY = e.point.y - (-0.5)
    let part = null
    if (localY > 1.95) {
      part = 'eyes'
    } else if (localY > 1.55) {
      part = 'face'
    } else if (localY > 0.75) {
      part = 'coat'
    } else if (localY > 0.0) {
      part = 'hands'
    }
    onHoverPart(part, e.point)
  }

  const handlePointerOut = () => {
    onHoverPart(null, null)
  }

  return (
    <group ref={modelRef}>
      <primitive
        object={scene}
        position={[0, 0, 0]}
        scale={[0.72, 0.72, 0.72]}
        rotation={[0, Math.PI, 0]}
        onPointerMove={handlePointerMove}
        onPointerOut={handlePointerOut}
        onDoubleClick={(e) => {
          e.stopPropagation()
          onClickPart(e.point)
        }}
      />
    </group>
  )
}

// Victorian London Scene environment
function VictorianScene({ activePart, onHoverPart, onClickPart }) {
  const groupRef = useRef()

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0006
    }
  })

  return (
    <group ref={groupRef}>
      {/* Ground plane - wet cobblestone */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial
          color="#151515"
          roughness={0.25}
          metalness={0.7}
        />
      </mesh>

      {/* Central Pedestal */}
      <Float speed={0.4} rotationIntensity={0} floatIntensity={0.2}>
        <group position={[0, 1, 0]}>
          <mesh position={[0, -0.8, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.5, 0.4, 2.5]} />
            <meshStandardMaterial color="#252525" roughness={0.5} metalness={0.3} />
          </mesh>
          <mesh position={[0, -0.3, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.95, 1.05, 0.6, 16]} />
            <meshStandardMaterial color="#181818" roughness={0.4} metalness={0.5} />
          </mesh>

          {/* Model container with Suspense */}
          <Suspense fallback={
            <mesh position={[0, 0.5, 0]}>
              <boxGeometry args={[0.8, 2, 0.8]} />
              <meshStandardMaterial color="#c9a84c" wireframe />
            </mesh>
          }>
            <WilliamModel 
              activePart={activePart} 
              onHoverPart={onHoverPart} 
              onClickPart={onClickPart} 
            />
          </Suspense>

          {/* Golden Nameplate */}
          <mesh position={[0, -0.3, 1.06]} castShadow>
            <boxGeometry args={[1.3, 0.25, 0.02]} />
            <meshStandardMaterial color="#c9a84c" roughness={0.2} metalness={0.8} />
          </mesh>
        </group>
      </Float>

      {/* Gas lamps */}
      {[[-4, 0, -3], [4, 0, -3], [-4, 0, 3], [4, 0, 3]].map((pos, i) => (
        <group key={i} position={pos}>
          <mesh position={[0, 1.5, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.09, 3, 8]} />
            <meshStandardMaterial color="#202020" roughness={0.4} metalness={0.6} />
          </mesh>
          <mesh position={[0, 3.2, 0]} castShadow>
            <boxGeometry args={[0.35, 0.45, 0.35]} />
            <meshStandardMaterial color="#121212" roughness={0.3} metalness={0.5} />
          </mesh>
          <mesh position={[0, 3.2, 0]}>
            <sphereGeometry args={[0.13]} />
            <meshStandardMaterial
              color="#c9a84c"
              emissive="#c9a84c"
              emissiveIntensity={2.5}
              transparent
              opacity={0.9}
            />
          </mesh>
          <pointLight
            position={[0, 3.5, 0]}
            color="#c9a84c"
            intensity={2}
            distance={8}
            castShadow
          />
        </group>
      ))}

      {/* Silhouette of Victorian buildings */}
      {[
        [-9, 3, -8, 4, 10],
        [9, 4, -7, 3.5, 12],
        [-8, 2.5, 8, 5, 9],
        [8, 4, 8, 3, 11],
        [0, 3, -12, 6, 10],
      ].map(([x, _y, z, w, h], i) => (
        <mesh key={i} position={[x, h / 2 - 1, z]} castShadow receiveShadow>
          <boxGeometry args={[w, h, 3]} />
          <meshStandardMaterial color="#050505" roughness={0.9} metalness={0.0} />
        </mesh>
      ))}
    </group>
  )
}

// Particle fog
function FogParticles() {
  const particlesRef = useRef()
  const count = 300

  const positionsArray = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 24
      arr[i * 3 + 1] = Math.random() * 6
      arr[i * 3 + 2] = (Math.random() - 0.5) * 24
    }
    return arr
  }, [])

  useFrame((state) => {
    if (!particlesRef.current) return
    const geo = particlesRef.current.geometry
    const posAttr = geo.attributes.position
    if (!posAttr) return
    const positions = posAttr.array
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] += 0.004
      positions[i * 3] += Math.sin(state.clock.elapsedTime * 0.8 + i) * 0.003
      if (positions[i * 3 + 1] > 6) {
        positions[i * 3 + 1] = -1
      }
    }
    posAttr.needsUpdate = true
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positionsArray, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#c9a84c"
        transparent
        opacity={0.35}
        sizeAttenuation
      />
    </points>
  )
}

// Camera Director handling Cinematic Entry, Focus targets, and double-clicks
function CameraDirector({
  activePart,
  focusPoint,
  cinematicActive,
  onCinematicComplete,
  inspectMode
}) {
  const { camera } = useThree()
  const timeRef = useRef(0)

  useFrame((state, delta) => {
    if (cinematicActive) {
      // 1. Cinematic Entry: Orbiting zoom-in
      timeRef.current += delta * 0.28
      const radius = 14 - timeRef.current * 1.8
      camera.position.x = Math.sin(timeRef.current) * radius
      camera.position.z = Math.cos(timeRef.current) * radius
      camera.position.y = 2.5 + Math.sin(timeRef.current * 0.6) * 1.5
      camera.lookAt(0, 0.6, 0)

      if (timeRef.current > 4.5) {
        onCinematicComplete()
      }
    } else if (inspectMode) {
      // Camera is handled by OrbitControls in Photo / Inspect Mode
    } else {
      // 2. Interactive Focus position interpolations
      let targetPos = new THREE.Vector3(4.2, 1.6, 4.2)
      let targetLook = new THREE.Vector3(0, 0.6, 0)

      if (activePart === 'eyes') {
        targetPos.set(0.0, 1.85, 1.2)
        targetLook.set(0.0, 1.85, 0)
      } else if (activePart === 'face') {
        targetPos.set(0.0, 1.75, 1.4)
        targetLook.set(0.0, 1.65, 0)
      } else if (activePart === 'coat') {
        targetPos.set(0.0, 0.9, 2.0)
        targetLook.set(0.0, 0.7, 0)
      } else if (activePart === 'hands') {
        targetPos.set(0.4, 0.45, 1.6)
        targetLook.set(0.0, 0.45, 0)
      } else if (focusPoint) {
        // Target focus from double click
        targetPos.copy(focusPoint).add(new THREE.Vector3(0.4, 0.2, 0.8))
        targetLook.copy(focusPoint)
      }

      // Smooth lerp camera position and orientation
      camera.position.lerp(targetPos, delta * 2.8)
      
      const currentLook = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).add(camera.position)
      currentLook.lerp(targetLook, delta * 2.8)
      camera.lookAt(currentLook)
    }
  })

  return null
}

function LoadingFallback() {
  return (
    <mesh position={[0, 0.5, 0]}>
      <boxGeometry args={[1, 2, 1]} />
      <meshStandardMaterial color="#c9a84c" wireframe />
    </mesh>
  )
}

export default function ModelReveal() {
  const [showUI, setShowUI] = useState(false)
  const [currentNarration, setCurrentNarration] = useState(0)
  const [narrationFinished, setNarrationFinished] = useState(false)
  
  // Cinematic states
  const [cinematicActive, setCinematicActive] = useState(true)
  const [cinematicFinishedAlert, setCinematicFinishedAlert] = useState(false)

  // Interactive focus/hover states
  const [hoveredPart, setHoveredPart] = useState(null)
  const [focusPoint, setFocusPoint] = useState(null)
  const [inspectMode, setInspectMode] = useState(false)
  const [flash, setFlash] = useState(false)

  const narrationSentences = [
    "In the end, the truth is not merely a collection of facts pinned to a board...",
    "It is the quiet weight of one's actions, and the lives changed in their wake.",
    "Syed Faris remains, by every measure of deduction, an extraordinary soul in a broken world.",
    "His mystery is solved, yet his story has only just begun.",
    "Case File #221B is officially closed."
  ]

  // Typewriter/narration progression
  useEffect(() => {
    if (cinematicActive) return // Wait for entry animation

    if (currentNarration < narrationSentences.length) {
      const timer = setTimeout(() => {
        setCurrentNarration(prev => prev + 1)
      }, 4500)
      return () => clearTimeout(timer)
    } else {
      setNarrationFinished(true)
      setTimeout(() => setShowUI(true), 800)
    }
  }, [currentNarration, cinematicActive])

  const handleCinematicComplete = () => {
    setCinematicActive(false)
    setCinematicFinishedAlert(true)
    setTimeout(() => {
      setCinematicFinishedAlert(false)
    }, 4000)
  }

  const skipNarration = () => {
    setNarrationFinished(true)
    setShowUI(true)
  }

  const handleHoverPart = (part, _point) => {
    if (inspectMode) return // Disable hover zoom in photo mode
    setHoveredPart(part)
  }

  const handleClickPart = (point) => {
    if (inspectMode) return
    setFocusPoint(point)
    // Clear focus point after some time or double-click elsewhere
    setTimeout(() => setFocusPoint(null), 6000)
  }

  const toggleInspectMode = () => {
    setInspectMode(!inspectMode)
    setHoveredPart(null)
    setFocusPoint(null)
  }

  const takeScreenshot = () => {
    const canvas = document.querySelector('canvas')
    if (canvas) {
      setFlash(true)
      setTimeout(() => setFlash(false), 600)
      
      const url = canvas.toDataURL('image/png')
      const link = document.createElement('a')
      link.href = url
      link.download = 'William_Moriarty_Evidence.png'
      link.click()
    }
  }

  return (
    <motion.div
      className="fixed inset-0 bg-black overflow-hidden select-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
      style={{ zIndex: 50 }}
    >
      {/* Camera shutter flash effect */}
      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-white z-50 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* 3D View Canvas */}
      <Canvas
        shadows
        gl={{ antialias: true, alpha: false, preserveDrawingBuffer: true }}
        camera={{ position: [9, 3.5, 9], fov: 42 }}
        style={{ background: '#030303' }}
      >
        <ambientLight intensity={0.15} />
        
        {/* Cinematic direction spotlight */}
        <directionalLight
          position={[6, 12, 6]}
          intensity={0.8}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        
        <fog attach="fog" args={['#030303', 6, 22]} />

        <VictorianScene 
          activePart={hoveredPart} 
          onHoverPart={handleHoverPart} 
          onClickPart={handleClickPart} 
        />
        
        <FogParticles />
        <Stars radius={60} depth={20} count={800} factor={4} saturation={0.1} fade speed={0.6} />

        <CameraDirector 
          activePart={hoveredPart}
          focusPoint={focusPoint}
          cinematicActive={cinematicActive}
          onCinematicComplete={handleCinematicComplete}
          inspectMode={inspectMode}
        />

        {inspectMode && (
          <OrbitControls
            enableZoom={true}
            enablePan={true}
            minDistance={2.5}
            maxDistance={12}
            maxPolarAngle={Math.PI / 2.1}
            enableDamping
            dampingFactor={0.05}
          />
        )}
      </Canvas>

      {/* Cinematic Entry completed banners */}
      <AnimatePresence>
        {cinematicFinishedAlert && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-1/4 left-1/2 -translate-x-1/2 z-30 text-center pointer-events-none"
          >
            <h2 className="text-[var(--color-gold)] text-xl md:text-3xl tracking-[10px] uppercase font-bold mb-2 glow-text"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Investigation Complete
            </h2>
            <p className="text-[var(--color-ivory)]/50 text-xs tracking-[4px]"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Continue Exploring
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Narration Overlay */}
      <AnimatePresence mode="wait">
        {!cinematicActive && !narrationFinished && currentNarration < narrationSentences.length && (
          <motion.div
            key={currentNarration}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 px-8 text-center"
          >
            <p className="text-xl md:text-3xl text-[var(--color-ivory)]/70 italic leading-relaxed max-w-3xl filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              "{narrationSentences[currentNarration]}"
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip Narration */}
      {!cinematicActive && !narrationFinished && (
        <button
          onClick={skipNarration}
          className="absolute bottom-8 right-8 z-30 text-[var(--color-gold)]/40 hover:text-[var(--color-gold)] transition-colors text-xs tracking-[4px] uppercase"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          Skip Narration ▸
        </button>
      )}

      {/* Hover HUD Card */}
      <AnimatePresence>
        {!inspectMode && hoveredPart && HOVER_INFOS[hoveredPart] && (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="absolute left-8 top-1/3 z-30 max-w-xs md:max-w-sm pointer-events-none"
          >
            <div className="bg-black/90 border border-[var(--color-gold)]/30 p-6 rounded-sm relative">
              <div className="absolute inset-1 border border-[var(--color-gold)]/5" />
              <h3 className="text-[var(--color-gold)] tracking-[3px] text-sm mb-2 font-bold"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                {HOVER_INFOS[hoveredPart].title}
              </h3>
              <p className="text-[var(--color-ivory)]/70 text-sm leading-relaxed"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {HOVER_INFOS[hoveredPart].text}
              </p>
              <div className="mt-4 flex gap-1 items-center">
                <span className="w-1.5 h-1.5 bg-[var(--color-gold)] rounded-full animate-ping" />
                <span className="text-[var(--color-gold)]/50 text-[10px] tracking-[2px] uppercase">inspected</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Double click instruction */}
      {!inspectMode && narrationFinished && !hoveredPart && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          className="absolute left-8 bottom-8 text-[var(--color-ivory)]/30 text-xs tracking-[3px]"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          DOUBLE CLICK TO FOCUS ZONE
        </motion.div>
      )}

      {/* Controls HUD (Photo mode and zoom indicators) */}
      {narrationFinished && (
        <div className="absolute bottom-8 right-8 z-30 flex gap-4 pointer-events-auto">
          {inspectMode && (
            <button
              onClick={takeScreenshot}
              className="px-6 py-2 border border-white/20 bg-white/5 text-white tracking-[2px] text-xs hover:bg-white hover:text-black transition-all"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              TAKE EVIDENCE PHOTO
            </button>
          )}

          <button
            onClick={toggleInspectMode}
            className={`px-6 py-2 border tracking-[2px] text-xs transition-all ${
              inspectMode
                ? 'border-[var(--color-gold)] bg-[var(--color-gold)]/10 text-[var(--color-gold)]'
                : 'border-[var(--color-gold)]/30 text-[var(--color-gold)]/80 hover:bg-[var(--color-gold)]/10'
            }`}
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            {inspectMode ? 'EXIT INSPECTION' : 'INSPECT EVIDENCE'}
          </button>
        </div>
      )}

      {/* Main UI Overlay (Credits / Closure info) */}
      <AnimatePresence>
        {showUI && !inspectMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0 pointer-events-none flex flex-col items-center justify-end pb-24"
            style={{ zIndex: 10 }}
          >
            {/* Top gradient */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/80 to-transparent" />
            {/* Bottom gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/80 to-transparent" />

            {/* Top text */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1.5 }}
              className="absolute top-8 text-center"
            >
              <p className="text-[var(--color-gold)]/30 tracking-[8px] text-xs"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                THE FINAL SCENE
              </p>
            </motion.div>

            {/* Bottom content */}
            <div className="text-center z-10 relative px-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 1.5 }}
                className="text-3xl md:text-5xl text-[var(--color-gold)] tracking-[8px] mb-4 glow-text"
                style={{ fontFamily: 'Cinzel, serif', fontWeight: 800 }}
              >
                SYED FARIS
              </motion.h1>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1.5 }}
              >
                <div className="victorian-divider py-2">
                  <span className="ornament text-[var(--color-gold)]/40 text-sm">✦</span>
                </div>
                <p className="text-[var(--color-ivory)]/40 text-sm tracking-[4px] mb-2"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  INVESTIGATED BY
                </p>
                <p className="text-[var(--color-gold)]/60 text-lg tracking-[6px]"
                  style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600 }}
                >
                  OFFICER BANU
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.2, duration: 2 }}
                className="mt-8"
              >
                <p className="text-[var(--color-ivory)]/20 text-xs tracking-[6px]"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  CASE FILE #221B — CLOSED
                </p>
                <div className="mt-4 flex justify-center gap-2">
                  <div className="w-16 h-px bg-gradient-to-r from-transparent to-[var(--color-gold)]/20" />
                  <span className="text-[var(--color-gold)]/30 text-xs">⬥</span>
                  <div className="w-16 h-px bg-gradient-to-l from-transparent to-[var(--color-gold)]/20" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drag instruction in Inspect Mode */}
      {inspectMode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[var(--color-ivory)]/30 text-xs tracking-[3px] pointer-events-none"
          style={{ fontFamily: 'Cinzel, serif', zIndex: 20 }}
        >
          DRAG TO ROTATE & PAN | WHEEL TO ZOOM
        </motion.div>
      )}
    </motion.div>
  )
}
