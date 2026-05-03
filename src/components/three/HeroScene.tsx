"use client"
import { useRef, useMemo } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Float, Sphere, MeshDistortMaterial, Stars } from "@react-three/drei"
import * as THREE from "three"

function FloatingOrb({
  position,
  color,
  scale = 1,
  speed = 1,
  distort = 0.4,
}: {
  position: [number, number, number]
  color: string
  scale?: number
  speed?: number
  distort?: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.1 * speed
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.15 * speed
  })

  return (
    <Float speed={speed * 2} rotationIntensity={0.5} floatIntensity={1.2}>
      <Sphere ref={meshRef} args={[1, 64, 64]} position={position} scale={scale}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={distort}
          speed={3}
          roughness={0}
          metalness={0.1}
          transparent
          opacity={0.85}
        />
      </Sphere>
    </Float>
  )
}

function ParticleField() {
  const count = 800
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return arr
  }, [])

  const pointsRef = useRef<THREE.Points>(null)
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#7E00E1" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

function CameraMouseRig() {
  const { camera } = useThree()
  const mouse = useRef({ x: 0, y: 0 })

  useFrame(() => {
    camera.position.x += (mouse.current.x * 0.5 - camera.position.x) * 0.05
    camera.position.y += (-mouse.current.y * 0.3 - camera.position.y) * 0.05
    camera.lookAt(0, 0, 0)
  })

  if (typeof window !== "undefined") {
    window.onmousemove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
  }

  return null
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#7E00E1" />
        <pointLight position={[-10, -5, -5]} intensity={0.8} color="#002AFF" />

        <Stars radius={80} depth={50} count={2000} factor={3} saturation={0} fade speed={0.5} />
        <ParticleField />

        <FloatingOrb position={[3, 1, -2]} color="#7E00E1" scale={1.4} speed={0.8} distort={0.5} />
        <FloatingOrb position={[-3.5, -1, -3]} color="#002AFF" scale={1.0} speed={1.2} distort={0.3} />
        <FloatingOrb position={[0, -2, -1]} color="#A0E510" scale={0.6} speed={1.5} distort={0.6} />

        <CameraMouseRig />
      </Canvas>
    </div>
  )
}
