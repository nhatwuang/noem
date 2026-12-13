import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function ChristmasHouse({ position, rotation = 0, color = '#9d4f3f', scale = 1 }) {
  const chimneySmoke = useRef()
  useFrame((state) => {
    if (chimneySmoke.current) chimneySmoke.current.position.y = 3.25 + Math.sin(state.clock.elapsedTime * 0.8) * 0.12
  })

  return (
    <group
      position={position}
      rotation={[0, rotation, 0]}
      scale={scale}
    >
      <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 2.5, 2.7]} />
        <meshStandardMaterial color={color} roughness={0.88} metalness={0.02} />
      </mesh>
      {[-0.9, 0, 0.9].map((x) => (
        <mesh key={x} position={[x, 1.25, 1.355]}>
          <boxGeometry args={[0.035, 2.45, 0.018]} />
          <meshStandardMaterial color="#5d2f31" roughness={0.92} />
        </mesh>
      ))}
      {[0.35, 1.05, 1.75, 2.45].map((y) => (
        <mesh key={y} position={[0, y, 1.355]}>
          <boxGeometry args={[3.08, 0.025, 0.018]} />
          <meshStandardMaterial color="#672f33" roughness={0.92} />
        </mesh>
      ))}
      <mesh position={[0, 2.85, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2.55, 1.55, 4]} />
        <meshStandardMaterial color="#6f1d28" roughness={0.84} />
      </mesh>
      {[-1.35, -0.45, 0.45, 1.35].map((x) => (
        <mesh key={x} position={[x, 2.86, 1.2]} rotation={[0.62, 0, 0]}>
          <boxGeometry args={[0.06, 1.8, 0.025]} />
          <meshStandardMaterial color="#4a171e" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 3.2, 0]} castShadow>
        <boxGeometry args={[3.9, 0.16, 3.15]} />
        <meshStandardMaterial color="#edf5f7" roughness={0.78} />
      </mesh>
      <mesh position={[0, 1.15, 1.38]}>
        <boxGeometry args={[0.75, 1.55, 0.08]} />
        <meshStandardMaterial color="#5b3429" roughness={0.6} />
      </mesh>
      <mesh position={[-0.95, 1.55, 1.4]}><boxGeometry args={[0.65, 0.65, 0.08]} /><meshStandardMaterial color="#ffd778" emissive="#ffc34d" emissiveIntensity={1.5} /></mesh>
      <mesh position={[0.95, 1.55, 1.4]}><boxGeometry args={[0.65, 0.65, 0.08]} /><meshStandardMaterial color="#ffd778" emissive="#ffc34d" emissiveIntensity={1.5} /></mesh>
      <mesh ref={chimneySmoke} position={[1.1, 3.25, -0.25]} castShadow>
        <boxGeometry args={[0.42, 1.15, 0.42]} />
        <meshStandardMaterial color="#7f4a3d" />
      </mesh>
      {[-1.75, 1.75].map((x) => (
        <group key={x} position={[x, 0.45, 1.42]}>
          <mesh castShadow><boxGeometry args={[0.12, 0.9, 0.12]} /><meshStandardMaterial color="#5b3a2a" /></mesh>
          <mesh position={[0, 0.65, 0]}><sphereGeometry args={[0.22, 12, 12]} /><meshStandardMaterial color="#b22b32" /></mesh>
        </group>
      ))}
    </group>
  )
}
