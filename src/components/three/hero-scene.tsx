"use client"

import { useRef } from "react"
import * as THREE from "three"
import { Canvas, useFrame } from "@react-three/fiber"
import { MeshDistortMaterial, Sparkles } from "@react-three/drei"
import { useReducedMotion } from "framer-motion"

/**
 * The 3D "Heliox sun" — a properly volumetric take on the site's CSS orbital
 * sun art. Theme-neutral colors (ember + warm stone) read well over both the
 * dark (#121110) and light (#f7f3ec) page backgrounds; the canvas itself stays
 * fully transparent.
 */

const EMBER = "#e87056"
const EMBER_DEEP = "#d95c41"
const STONE = "#8a8478"

function HelioxSun({ reduced }: { reduced: boolean }) {
  const parallax = useRef<THREE.Group>(null)
  const auto = useRef<THREE.Group>(null)
  const ringA = useRef<THREE.Group>(null)
  const ringB = useRef<THREE.Group>(null)
  const orbiterA = useRef<THREE.Group>(null)
  const orbiterB = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    // Reduced motion: leave the scene in its initial, static pose.
    if (reduced) return

    // Subtle mouse parallax on the root group (frame-rate independent damping).
    const p = parallax.current
    if (p) {
      p.rotation.x = THREE.MathUtils.damp(p.rotation.x, state.pointer.y * 0.18, 3, delta)
      p.rotation.y = THREE.MathUtils.damp(p.rotation.y, state.pointer.x * 0.18, 3, delta)
    }

    // Slow constant auto-rotation of the whole sun.
    if (auto.current) auto.current.rotation.y += delta * 0.12

    // Rings precess slowly in opposite directions.
    if (ringA.current) ringA.current.rotation.y += delta * 0.1
    if (ringB.current) ringB.current.rotation.y -= delta * 0.07

    // Satellites travel along their (tilted) orbital planes at different speeds.
    if (orbiterA.current) orbiterA.current.rotation.z += delta * 0.45
    if (orbiterB.current) orbiterB.current.rotation.z -= delta * 0.28
  })

  return (
    <group ref={parallax}>
      <group ref={auto}>
        {/* Core sun: slow organic wobble */}
        <mesh>
          <sphereGeometry args={[1.55, 64, 64]} />
          <MeshDistortMaterial
            color={EMBER}
            emissive={EMBER_DEEP}
            emissiveIntensity={0.5}
            roughness={0.25}
            distort={0.35}
            speed={reduced ? 0 : 1.6}
          />
        </mesh>

        {/* Inner orbit ring + ember satellite */}
        <group ref={ringA}>
          <group rotation={[1.05, 0, 0.45]}>
            <mesh>
              <torusGeometry args={[2.5, 0.012, 12, 160]} />
              <meshBasicMaterial color={STONE} transparent opacity={0.45} toneMapped={false} />
            </mesh>
            <group ref={orbiterA} rotation={[0, 0, 0.6]}>
              <mesh position={[2.5, 0, 0]}>
                <sphereGeometry args={[0.09, 24, 24]} />
                <meshStandardMaterial
                  color={EMBER}
                  emissive={EMBER_DEEP}
                  emissiveIntensity={0.9}
                  roughness={0.3}
                />
              </mesh>
            </group>
          </group>
        </group>

        {/* Outer orbit ring + stone satellite */}
        <group ref={ringB}>
          <group rotation={[-0.6, 0.2, -1.05]}>
            <mesh>
              <torusGeometry args={[3.1, 0.012, 12, 180]} />
              <meshBasicMaterial color={STONE} transparent opacity={0.45} toneMapped={false} />
            </mesh>
            <group ref={orbiterB} rotation={[0, 0, 2.4]}>
              <mesh position={[3.1, 0, 0]}>
                <sphereGeometry args={[0.09, 24, 24]} />
                <meshStandardMaterial color={STONE} roughness={0.5} />
              </mesh>
            </group>
          </group>
        </group>
      </group>

      {/* Drifting sparkles: ember foreground, stone dust behind */}
      <Sparkles count={50} scale={7} size={2.5} speed={reduced ? 0 : 0.3} color={EMBER} opacity={0.8} />
      <Sparkles count={30} scale={8} size={1.8} speed={reduced ? 0 : 0.22} color={STONE} opacity={0.55} />
    </group>
  )
}

export default function HeroScene() {
  const reduced = useReducedMotion() ?? false

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true }}
      frameloop={reduced ? "demand" : "always"}
      style={{ touchAction: "none" }}
    >
      <ambientLight intensity={0.5} />
      {/* Ember-tinted key light, upper right */}
      <pointLight position={[4, 4, 5]} intensity={30} distance={0} color="#f0a181" />
      {/* Soft neutral fill, low left */}
      <pointLight position={[-4, -2.5, 3]} intensity={10} distance={0} color="#cfc8bb" />
      <HelioxSun reduced={reduced} />
    </Canvas>
  )
}
