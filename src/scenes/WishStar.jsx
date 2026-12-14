import { Html, Sparkles } from '@react-three/drei'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

const flightDuration = 5.2

function createStarShape() {
  const shape = new THREE.Shape()
  const outerRadius = 0.72
  const innerRadius = 0.33

  for (let point = 0; point < 10; point += 1) {
    const angle = Math.PI / 2 - point * Math.PI / 5
    const radius = point % 2 === 0 ? outerRadius : innerRadius
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius
    if (point === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()
  return shape
}

export default function WishStar({ wish, onComplete }) {
  const group = useRef()
  const light = useRef()
  const material = useRef()
  const startTime = useRef(null)
  const completed = useRef(false)
  const path = useRef(null)
  const starShape = useMemo(() => createStarShape(), [])

  useEffect(() => {
    startTime.current = null
    completed.current = false
    path.current = wish
      ? {
          start: new THREE.Vector3(0, 5.5, 2.8),
          control: new THREE.Vector3(Math.random() * 4 - 2, 11, 1),
          end: new THREE.Vector3(Math.random() * 6 - 3, 15, -1),
        }
      : null
    if (group.current) group.current.visible = Boolean(wish)
  }, [wish])

  useFrame((state) => {
    if (!wish || !group.current || !path.current) return
    if (startTime.current === null) startTime.current = state.clock.elapsedTime

    const elapsed = state.clock.elapsedTime - startTime.current
    const progress = elapsed / flightDuration
    if (progress >= 1) {
      group.current.visible = false
      if (!completed.current) {
        completed.current = true
        onComplete?.()
      }
      return
    }

    const eased = 1 - (1 - progress) ** 3
    const inverse = 1 - eased
    const startWeight = inverse * inverse
    const controlWeight = 2 * inverse * eased
    const endWeight = eased * eased
    const { start, control, end } = path.current
    group.current.position.set(
      startWeight * start.x + controlWeight * control.x + endWeight * end.x,
      startWeight * start.y + controlWeight * control.y + endWeight * end.y,
      startWeight * start.z + controlWeight * control.z + endWeight * end.z,
    )
    group.current.rotation.z = eased * Math.PI * 2
    group.current.scale.setScalar(0.5 + Math.sin(progress * Math.PI) * 0.28)
    if (material.current) material.current.opacity = Math.min(1, (1 - progress) * 5)
    if (light.current) light.current.intensity = 5 + Math.sin(elapsed * 9) * 2
  })

  return (
    <group ref={group} visible={false}>
      <mesh>
        <shapeGeometry args={[starShape]} />
        <meshStandardMaterial
          ref={material}
          color="#fff0a8"
          emissive="#ffc94d"
          emissiveIntensity={2.8}
          metalness={0.45}
          roughness={0.2}
          transparent
        />
      </mesh>
      <pointLight ref={light} color="#ffe28a" intensity={6} distance={8} />
      <Sparkles count={24} scale={[2.2, 2.2, 1.4]} size={2.8} speed={1.6} color="#fff0a8" />
      {wish && (
        <Html position={[0, 1, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <div className="wish-star-label">{wish.text}</div>
        </Html>
      )}
    </group>
  )
}
