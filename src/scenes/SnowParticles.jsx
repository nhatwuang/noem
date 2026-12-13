import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function SnowParticles({ count = 900 }) {
  const points = useRef()
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    let seed = 1837
    const random = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (random() - 0.5) * 52
      positions[i * 3 + 1] = random() * 28
      positions[i * 3 + 2] = (random() - 0.5) * 52
      speeds[i] = 0.018 + random() * 0.035
    }
    return { positions, speeds }
  }, [count])

  useFrame((state) => {
    const arr = points.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] -= speeds[i]
      arr[i * 3] += Math.sin(state.clock.elapsedTime * 0.35 + i) * 0.002
      if (arr[i * 3 + 1] < -0.2) {
        arr[i * 3 + 1] = 24 + Math.random() * 6
        arr[i * 3] = (Math.random() - 0.5) * 52
        arr[i * 3 + 2] = (Math.random() - 0.5) * 52
      }
    }
    points.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#fffdf1" size={0.16} sizeAttenuation transparent opacity={0.94} depthWrite={false} />
    </points>
  )
}
