import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

/* ──────────────────────────────────────────────
   Detect low-power / mobile devices
   ────────────────────────────────────────────── */
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])
  return isMobile
}

/* ──────────────────────────────────────────────
   Single floating wireframe primitive (lightweight)
   ────────────────────────────────────────────── */
function FloatingShape({ geometry, position, color, speed, scale }) {
  const meshRef = useRef()
  const mouseRef = useRef({ x: 0, y: 0 })

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime

    meshRef.current.rotation.x = t * speed * 0.15
    meshRef.current.rotation.y = t * speed * 0.2

    // Gentle float
    meshRef.current.position.y =
      position[1] + Math.sin(t * speed * 0.4) * 0.6
    meshRef.current.position.x =
      position[0] + Math.cos(t * speed * 0.3) * 0.3

    // Very subtle mouse follow (using pointer from state)
    meshRef.current.position.x += state.pointer.x * 0.15
    meshRef.current.position.y += state.pointer.y * 0.1
  })

  return (
    <Float speed={speed * 0.5} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {geometry}
        <meshBasicMaterial
          color={color}
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>
    </Float>
  )
}

/* ──────────────────────────────────────────────
   Lightweight particles using Points
   ────────────────────────────────────────────── */
function Particles({ count }) {
  const ref = useRef()

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18
      arr[i * 3 + 1] = (Math.random() - 0.5) * 18
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.015
    ref.current.rotation.x = state.pointer.y * 0.03
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#00d4ff"
        transparent
        opacity={0.5}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

/* ──────────────────────────────────────────────
   Scene — fewer objects, simpler materials
   ────────────────────────────────────────────── */
function Scene({ isMobile }) {
  const primitiveCount = isMobile ? 3 : 5
  const particleCount = isMobile ? 40 : 80

  const shapes = useMemo(() => [
    {
      geo: <icosahedronGeometry args={[1, 0]} />,
      pos: [-3.5, 2, -4],
      color: '#00d4ff',
      speed: 0.5,
      scale: isMobile ? 0.9 : 1.2,
    },
    {
      geo: <torusGeometry args={[0.8, 0.25, 12, 36]} />,
      pos: [4, -1.5, -5],
      color: '#a855f7',
      speed: 0.35,
      scale: isMobile ? 1 : 1.4,
    },
    {
      geo: <octahedronGeometry args={[0.7, 0]} />,
      pos: [-2.5, -3, -3],
      color: '#ec4899',
      speed: 0.55,
      scale: isMobile ? 0.8 : 1.1,
    },
    {
      geo: <dodecahedronGeometry args={[0.6, 0]} />,
      pos: [3, 3, -5],
      color: '#22d3ee',
      speed: 0.4,
      scale: 1,
    },
    {
      geo: <tetrahedronGeometry args={[0.6, 0]} />,
      pos: [0, -4.5, -4],
      color: '#a855f7',
      speed: 0.45,
      scale: 1.1,
    },
  ], [isMobile])

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={0.3} color="#00d4ff" />

      {shapes.slice(0, primitiveCount).map((s, i) => (
        <FloatingShape
          key={i}
          geometry={s.geo}
          position={s.pos}
          color={s.color}
          speed={s.speed}
          scale={s.scale}
        />
      ))}

      <Particles count={particleCount} />
    </>
  )
}

/* ──────────────────────────────────────────────
   Canvas wrapper — performance-optimized
   ────────────────────────────────────────────── */
export default function Background3D() {
  const isMobile = useIsMobile()

  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 55 }}
        dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 1.5)}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'low-power',
          stencil: false,
          depth: false,
        }}
        frameloop="always"
        style={{ background: 'transparent' }}
        resize={{ scroll: false }}
      >
        <Scene isMobile={isMobile} />
      </Canvas>
    </div>
  )
}
