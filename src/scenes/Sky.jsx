import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Sky() {
  const moon = useRef()
  const fireworks = useRef([])
  const mountainRanges = [
    [-43, 2, -36, 18, 24],
    [-25, 1, -48, 16, 22],
    [-5, 2, -54, 20, 28],
    [17, 1, -50, 18, 25],
    [38, 2, -38, 20, 27],
    [50, 1, -18, 17, 23],
  ]
  const distantForest = useMemo(() => {
    const trees = []
    for (let i = 0; i < 42; i++) {
      const angle = (i / 42) * Math.PI * 2
      const radius = 48 + (i % 5) * 1.8
      trees.push({
        position: [Math.cos(angle) * radius, 0, Math.sin(angle) * radius],
        scale: 0.75 + (i % 4) * 0.14,
        rotation: (i * 0.37) % Math.PI,
      })
    }
    return trees
  }, [])
  const stars = useMemo(() => {
    const positions = []
    let seed = 7311
    const random = () => {
      seed = (seed * 48271) % 2147483647
      return (seed - 1) / 2147483646
    }
    for (let i = 0; i < 900; i++) {
      const radius = 38 + random() * 32
      const theta = random() * Math.PI * 2
      const phi = random() * Math.PI * 0.48
      positions.push(Math.sin(phi) * Math.cos(theta) * radius, Math.cos(phi) * radius + 8, Math.sin(phi) * Math.sin(theta) * radius)
    }
    return new Float32Array(positions)
  }, [])

  useFrame((state) => {
    if (moon.current) moon.current.position.y = 25 + Math.sin(state.clock.elapsedTime * 0.12) * 0.12
    fireworks.current.forEach((firework, index) => {
      if (!firework) return
      const cycle = (state.clock.elapsedTime * 0.38 + index * 0.29) % 1
      const launch = cycle < 0.26
      const burst = cycle >= 0.26
      firework.visible = launch || burst
      firework.position.set(
        [-18, -8, 4, 14, 24][index],
        launch ? 5 + cycle * 28 : 13.5 + Math.sin(index * 1.7) * 1.4,
        -31 + (index % 2) * 4,
      )
      firework.scale.setScalar(burst ? 1.25 + (cycle - 0.26) * 2.8 : 0.1)
      firework.rotation.y = state.clock.elapsedTime * 0.2 + index
      firework.traverse((child) => {
        if (child.isMesh && child.material) {
          if (typeof child.material.opacity === 'number') {
            child.material.opacity = burst
              ? Math.max(0, 1 - (cycle - 0.26) * 1.15)
              : 0.95
            child.material.transparent = true
            child.material.depthWrite = false
          }
        }
      })
    })
  })

  return (
    <>
      <mesh scale={85} renderOrder={-10}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshBasicMaterial color="#1a0d20" side={2} depthWrite={false} fog={false} toneMapped={false} />
      </mesh>
      <mesh position={[-18, 13, -48]} rotation={[0.18, 0.42, -0.12]} scale={[1.15, 1, 1]}>
        <planeGeometry args={[24, 5]} />
        <meshBasicMaterial color="#78c7a8" transparent opacity={0.12} depthWrite={false} blending={2} side={2} toneMapped={false} />
      </mesh>
      <mesh position={[8, 16, -52]} rotation={[0.12, -0.28, 0.08]} scale={[1.05, 0.8, 1]}>
        <planeGeometry args={[28, 5]} />
        <meshBasicMaterial color="#9bbfa8" transparent opacity={0.1} depthWrite={false} blending={2} side={2} toneMapped={false} />
      </mesh>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[stars, 3]} /></bufferGeometry>
        <pointsMaterial color="#fff9d7" size={0.09} sizeAttenuation transparent opacity={0.95} />
      </points>
      <group ref={moon} position={[-19, 25, -28]}>
        <mesh>
          <sphereGeometry args={[2.6, 32, 32]} />
          <meshBasicMaterial color="#fffdf0" toneMapped={false} />
        </mesh>
        <pointLight color="#fff7d1" intensity={18} distance={38} decay={2} />
      </group>
      {[-18, -8, 4, 14, 24].map((x, index) => (
        <group
          key={`firework-${index}`}
          ref={(node) => { fireworks.current[index] = node }}
          position={[x, 10, -36]}
        >
        <mesh position={[0, -1.8, 0]} scale={[0.12, 1.8, 0.12]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial
            color="#fff1c2"
            transparent
            opacity={0.7}
            toneMapped={false}
          />
        </mesh>
          {Array.from({ length: 30 }).map((_, particle) => {
            const angle = (particle / 30) * Math.PI * 2
            const ring = particle % 3
            const radius = ring === 0 ? 1.55 : ring === 1 ? 1.12 : 0.68
            const palette = [
              '#ff2f68',
              '#ffd84a',
              '#66e6a7',
              '#55aaff',
              '#ff85c8',
              '#fff4ca',
            ]
            return (
              <mesh
                key={particle}
                position={[Math.cos(angle) * radius, Math.sin(angle) * radius, ((particle % 5) - 2) * 0.16]}
              >
                <sphereGeometry args={[particle % 4 === 0 ? 0.09 : 0.058, 8, 8]} />
                <meshBasicMaterial
                  color={palette[(particle + index * 2) % palette.length]}
                  transparent
                  opacity={0.95}
                  toneMapped={false}
                />
              </mesh>
            )
          })}
          <pointLight
            color={['#ff3158', '#ffd56a', '#66e6a7', '#fff4ca'][index % 4]}
            intensity={12}
            distance={12}
            decay={2}
          />
        </group>
      ))}
      {mountainRanges.map(([x, y, z, radius, height], index) => (
        <group key={index} position={[x, y, z]}>
          <mesh position={[0, height * 0.32, 0]} rotation={[0, index * 0.31, 0]} receiveShadow>
            <coneGeometry args={[radius, height, 7]} />
            <meshStandardMaterial color={index % 2 ? '#6d7886' : '#7b8491'} roughness={0.96} metalness={0.02} flatShading />
          </mesh>
          <mesh position={[0, height * 0.72, 0]} rotation={[0, index * 0.31, 0]}>
            <coneGeometry args={[radius * 0.48, height * 0.34, 7]} />
            <meshStandardMaterial color="#edf1f2" roughness={0.92} flatShading />
          </mesh>
        </group>
      ))}
      {distantForest.map(({ position, scale, rotation }, index) => (
        <group key={index} position={position} rotation={[0, rotation, 0]} scale={scale}>
          <mesh position={[0, 1.2, 0]} castShadow>
            <coneGeometry args={[0.9, 2.4, 8]} />
            <meshStandardMaterial color={index % 3 ? '#173e32' : '#1d4938'} roughness={0.9} />
          </mesh>
          <mesh position={[0, 2.15, 0]} castShadow>
            <coneGeometry args={[0.58, 1.55, 8]} />
            <meshStandardMaterial color={index % 3 ? '#214638' : '#285441'} roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.09, 0.12, 0.8, 6]} />
            <meshStandardMaterial color="#543a2b" />
          </mesh>
        </group>
      ))}
    </>
  )
}
