import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Reindeer({ position, rotation = 0, phase = 0 }) {
  const legs = useRef([])

  useFrame((state) => {
    legs.current.forEach((leg, index) => {
      if (leg) leg.rotation.x = Math.sin(state.clock.elapsedTime * 4.2 + phase + index * 1.4) * 0.16
    })
  })

  return (
    <group position={position} rotation={[0, rotation, 0]} scale={0.58}>
      <mesh position={[0, 0.9, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.42, 0.95, 8, 14]} />
        <meshStandardMaterial color="#965e40" roughness={0.78} />
      </mesh>
      <mesh position={[0.72, 1.22, 0]} rotation={[0, 0, -0.18]} castShadow>
        <sphereGeometry args={[0.46, 20, 16]} />
        <meshStandardMaterial color="#a66b48" roughness={0.72} />
      </mesh>
      <mesh position={[1.12, 1.16, 0]} castShadow>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#ce2634" emissive="#ed3b43" emissiveIntensity={3} roughness={0.38} />
      </mesh>
      {[-0.29, 0.29].map((z) => (
        <mesh key={`ear-${z}`} position={[0.58, 1.55, z]} rotation={[Math.PI / 2.6, z * 0.45, -0.12]} castShadow>
          <coneGeometry args={[0.13, 0.38, 10]} />
          <meshStandardMaterial color="#855740" roughness={0.78} />
        </mesh>
      ))}
      {[-0.19, 0.19].map((z) => (
        <mesh key={`eye-${z}`} position={[0.98, 1.34, z]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshStandardMaterial color="#1a110e" roughness={0.35} />
        </mesh>
      ))}
      <mesh position={[1.04, 1.04, 0]} scale={[1.12, 0.72, 0.82]} castShadow>
        <sphereGeometry args={[0.22, 16, 12]} />
        <meshStandardMaterial color="#c79a78" roughness={0.82} />
      </mesh>
      {[-0.18, 0.18].map((z) => (
        <group key={`antler-${z}`} position={[0.42, 1.68, z]} rotation={[z * 0.9, 0, -0.18]}>
          <mesh position={[0, 0.18, 0]}><cylinderGeometry args={[0.035, 0.045, 0.78, 8]} /><meshStandardMaterial color="#d1b17a" roughness={0.66} /></mesh>
          <mesh position={[0.05, 0.46, 0.18]} rotation={[0.72, 0, 0.42]}><cylinderGeometry args={[0.025, 0.032, 0.42, 8]} /><meshStandardMaterial color="#d1b17a" /></mesh>
          <mesh position={[-0.04, 0.3, -0.18]} rotation={[-0.72, 0, -0.36]}><cylinderGeometry args={[0.025, 0.032, 0.38, 8]} /><meshStandardMaterial color="#d1b17a" /></mesh>
        </group>
      ))}
      {[-0.38, 0.38].map((z) => [-0.48, 0.48].map((x, index) => (
        <mesh
          ref={(node) => { legs.current[index + (z > 0 ? 2 : 0)] = node }}
          key={`${x}-${z}`}
          position={[x, 0.26, z]}
          castShadow
        >
          <cylinderGeometry args={[0.065, 0.085, 0.82, 10]} />
          <meshStandardMaterial color="#6b402f" roughness={0.84} />
        </mesh>
      )))}
      <mesh position={[0.18, 1.02, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <torusGeometry args={[0.44, 0.05, 8, 24]} />
        <meshStandardMaterial color="#b72d35" roughness={0.5} />
      </mesh>
      {[-0.32, 0.32].map((z) => (
        <mesh key={z} position={[0.02, 0.98, z]} castShadow>
          <sphereGeometry args={[0.09, 10, 10]} />
          <meshStandardMaterial color="#d9bd65" metalness={0.45} roughness={0.28} />
        </mesh>
      ))}
    </group>
  )
}

function Reins() {
  const reins = useMemo(() => [
    { startZ: -0.35, endZ: -0.25, endX: 2.94, endY: 0.68 },
    { startZ: 0.35, endZ: 0.25, endX: 2.94, endY: 0.68 },
    { startZ: -0.2, endZ: -0.75, endX: 3.93, endY: 0.68 },
    { startZ: 0.2, endZ: -0.81, endX: 3.93, endY: 0.68 },
    { startZ: -0.55, endZ: 0.75, endX: 3.93, endY: 0.68 },
    { startZ: 0.55, endZ: 0.81, endX: 3.93, endY: 0.68 },
  ], [])

  return (
    <group>
      {reins.map((rein, index) => {
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.08, 1.62, rein.startZ),
          new THREE.Vector3(0.35, 1.48, rein.startZ * 0.7),
          new THREE.Vector3(1.55, 1.22, rein.endZ),
          new THREE.Vector3(rein.endX, rein.endY, rein.endZ),
        ])
        return (
          <mesh key={index} castShadow>
            <tubeGeometry args={[curve, 18, 0.018, 6, false]} />
            <meshStandardMaterial color="#4b3024" roughness={0.58} />
          </mesh>
        )
      })}
      {[
        [-1.08, 1.62, -0.35],
        [-1.08, 1.62, 0.35],
      ].map((position, index) => (
        <mesh key={`hand-rein-${index}`} position={position} castShadow>
          <torusGeometry args={[0.07, 0.012, 6, 12]} />
          <meshStandardMaterial color="#c29a55" metalness={0.45} roughness={0.28} />
        </mesh>
      ))}
    </group>
  )
}

export function FallingPhotos({ sleighRef }) {
  const cards = useRef([])
  const texturesRef = useRef([])
  const photoFlights = useRef([])
  const sceneStart = useRef(null)
  const [textures, setTextures] = useState([])
  const photoLayout = useMemo(() => {
    const count = textures.length
    if (count === 0) return { positions: [], scale: 0.9 }

    if (count > 8) {
      const tiers = [
        { y: 8.45, capacity: 2 },
        { y: 7.55, capacity: 3 },
        { y: 6.65, capacity: 4 },
        { y: 5.75, capacity: 5 },
        { y: 4.85, capacity: 6 },
        { y: 3.95, capacity: 6 },
        { y: 3.05, capacity: 5 },
      ]
      const scale = 0.52
      const positions = []
      let remaining = count

      tiers.forEach(({ y, capacity }) => {
        const rowCount = Math.min(remaining, capacity)
        const treeRadius = Math.max(0.35, 3.3 - y * 0.27)
        const maxX = treeRadius - (1.18 * scale) / 2 - 0.05
        const spacing = rowCount > 1 ? (maxX * 2) / (rowCount - 1) : 0

        for (let column = 0; column < rowCount; column += 1) {
          const x = (column - (rowCount - 1) / 2) * spacing
          const z = Math.sqrt(Math.max(0.12, treeRadius ** 2 - x ** 2)) + 0.28
          positions.push(new THREE.Vector3(x, y, z))
        }

        remaining -= rowCount
      })

      return { positions, scale }
    }

    const columns = Math.min(3, count)
    const rows = Math.ceil(count / columns)
    const scale = count > 4 ? 0.7 : 0.9
    const columnSpacing = count > 4 ? 1.02 : 1.2

    const positions = Array.from({ length: count }, (_, index) => {
      const row = Math.floor(index / columns)
      const columnsInRow = Math.min(columns, count - row * columns)
      const column = index % columns
      const x = (column - (columnsInRow - 1) / 2) * columnSpacing
      const y = 7.75 + ((rows - 1) / 2 - row) * 0.95
      const treeRadius = Math.max(0.35, 3.3 - y * 0.27)
      const z = Math.sqrt(Math.max(0.12, treeRadius ** 2 - x ** 2)) + 0.28
      return new THREE.Vector3(x, y, z)
    })

    return { positions, scale }
  }, [textures.length])

  useEffect(() => {
    let cancelled = false
    const textureLoader = new THREE.TextureLoader()
    const loadManifest = async () => {
      let names = []
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}photos.json`)
        if (response.ok) names = await response.json()
      } catch {
        names = []
      }
      if (!Array.isArray(names) || names.length === 0) {
        names = [`${import.meta.env.BASE_URL}photo-placeholder.svg`]
      }
      const loaded = await Promise.all(names.map((name) => new Promise((resolve) => {
        textureLoader.load(
          name.startsWith('/')
            ? `${import.meta.env.BASE_URL}${name.slice(1)}`
            : `${import.meta.env.BASE_URL}photos/${name}`,
          (texture) => {
            texture.colorSpace = THREE.SRGBColorSpace
            resolve(texture)
          },
          undefined,
          () => resolve(null),
        )
      })))
      const validTextures = loaded.filter(Boolean)
      texturesRef.current = validTextures
      if (!cancelled) setTextures(validTextures)
    }
    loadManifest()
    return () => {
      cancelled = true
      texturesRef.current.forEach((texture) => texture.dispose())
    }
  }, [])

  useFrame((state) => {
    if (sceneStart.current === null) sceneStart.current = state.clock.elapsedTime

    cards.current.forEach((card, i) => {
      if (!card) return
      const launchInterval = textures.length > 8 ? 0.55 : 2.2
      const elapsed = state.clock.elapsedTime - sceneStart.current - 0.8 - i * launchInterval
      if (elapsed < 0 || !photoLayout.positions[i]) {
        card.visible = false
        return
      }

      if (!photoFlights.current[i] && sleighRef.current) {
        sleighRef.current.updateWorldMatrix(true, false)
        const start = sleighRef.current.localToWorld(
          new THREE.Vector3(-1.4 + i * 0.42, 1.45, i % 2 ? 0.55 : -0.55),
        )
        const drop = new THREE.Vector3(start.x, 0.8, start.z)
        const target = photoLayout.positions[i]
        photoFlights.current[i] = {
          start,
          drop,
          duration: Math.min(5, Math.max(2.8, drop.distanceTo(target) * 0.075)),
        }
      }

      const flight = photoFlights.current[i]
      if (!flight) {
        card.visible = false
        return
      }

      card.visible = true
      const fallDuration = 1.3
      const target = photoLayout.positions[i]
      if (elapsed < fallDuration) {
        const progress = elapsed / fallDuration
        const eased = progress * progress * (3 - 2 * progress)
        card.position.lerpVectors(flight.start, flight.drop, eased)
        card.position.x += Math.sin(progress * Math.PI) * 0.65
        card.rotation.set(progress * 0.8, Math.sin(progress * Math.PI) * 0.3, Math.sin(elapsed * 2 + i) * 0.12)
      } else if (elapsed < fallDuration + flight.duration) {
        const progress = (elapsed - fallDuration) / flight.duration
        const eased = progress * progress * (3 - 2 * progress)
        card.position.lerpVectors(flight.drop, target, eased)
        card.position.y += Math.sin(progress * Math.PI) * Math.min(4, flight.drop.distanceTo(target) * 0.08)
        card.rotation.set((1 - eased) * 0.4, Math.sin(progress * Math.PI) * 0.1, Math.sin(progress * Math.PI) * 0.12)
      } else {
        card.position.copy(target)
        card.rotation.set(0, 0, 0)
      }
    })
  })

  return (
    <group>
      {textures.map((texture, i) => (
        <group ref={(node) => { cards.current[i] = node }} key={i} scale={photoLayout.scale} visible={false}>
          <mesh castShadow>
            <boxGeometry args={[1.18, 0.88, 0.055]} />
            <meshStandardMaterial color="#f7edda" roughness={0.38} />
          </mesh>
          <mesh position={[0, 0, 0.034]}>
            <planeGeometry args={[1, 0.7]} />
            <meshBasicMaterial map={texture} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export default function SantaSleigh({ groupRef }) {
  const internalGroup = useRef()
  const group = groupRef || internalGroup

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime * 0.09
    const velocityX = -25 * Math.sin(t)
    const velocityZ = 17 * Math.cos(t)
    group.current.position.set(
      Math.cos(t) * 25,
      10 + Math.sin(t * 2.2) * 1.2,
      Math.sin(t) * 17,
    )
    group.current.rotation.y = Math.atan2(-velocityZ, velocityX)
  })

  return (
    <group ref={group}>
      <Reindeer position={[2.35, 0, 0]} phase={0} />
      <Reindeer position={[3.55, 0, 0.78]} phase={1.2} />
      <Reindeer position={[3.55, 0, -0.78]} phase={2.4} />
      <Reins />
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.7, 0]} rotation={[0, 0, -0.08]} castShadow>
          <boxGeometry args={[2.5, 0.25, 1.25]} />
          <meshStandardMaterial color="#b52f35" metalness={0.25} roughness={0.35} />
        </mesh>
        <mesh position={[-0.4, 1.15, 0]} rotation={[0, 0, -0.1]} castShadow>
          <boxGeometry args={[1.72, 0.18, 1.4]} />
          <meshStandardMaterial color="#74262d" metalness={0.12} roughness={0.5} />
        </mesh>
        {[-0.52, 0.52].map((z) => (
          <mesh key={z} position={[-0.6, 0.44, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <torusGeometry args={[0.62, 0.055, 8, 28, Math.PI]} />
            <meshStandardMaterial color="#d2a75c" metalness={0.7} roughness={0.25} />
          </mesh>
        ))}
        <mesh position={[-0.2, 1.65, 0]} castShadow>
          <sphereGeometry args={[0.62, 16, 16]} />
          <meshStandardMaterial color="#ad2631" roughness={0.62} />
        </mesh>
        <mesh position={[0.2, 2.18, 0]} scale={[1.12, 1, 0.92]} castShadow>
          <sphereGeometry args={[0.46, 20, 16]} />
          <meshStandardMaterial color="#eab58f" roughness={0.58} />
        </mesh>
        <mesh position={[0.02, 2.55, 0]} rotation={[0, 0, -0.55]} castShadow>
          <coneGeometry args={[0.48, 0.82, 16]} />
          <meshStandardMaterial color="#b72d35" roughness={0.58} />
        </mesh>
        <mesh position={[-0.36, 2.64, 0]} rotation={[0, 0, -0.5]} castShadow>
          <sphereGeometry args={[0.15, 12, 12]} />
          <meshStandardMaterial color="#fffaf0" roughness={0.82} />
        </mesh>
        <mesh position={[0.02, 2.82, 0]} castShadow>
          <sphereGeometry args={[0.13, 12, 12]} />
          <meshStandardMaterial color="#fffaf0" roughness={0.82} />
        </mesh>
        {[-0.16, 0.16].map((z) => (
          <mesh key={`santa-eye-${z}`} position={[0.56, 2.28, z]}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshStandardMaterial color="#26354a" roughness={0.35} />
          </mesh>
        ))}
        {[-0.16, 0.16].map((z) => (
          <mesh key={`santa-eye-glint-${z}`} position={[0.601, 2.305, z + (z > 0 ? 0.012 : -0.012)]}>
            <sphereGeometry args={[0.012, 8, 8]} />
            <meshBasicMaterial color="#fffdf2" />
          </mesh>
        ))}
        <mesh position={[0.66, 2.14, 0]} scale={[1.25, 0.72, 0.78]} castShadow>
          <sphereGeometry args={[0.12, 14, 12]} />
          <meshStandardMaterial color="#efb39a" roughness={0.62} />
        </mesh>
        <mesh position={[0.695, 2.02, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.09, 0.018, 8, 18, Math.PI]} />
          <meshStandardMaterial color="#9f4a43" roughness={0.55} />
        </mesh>
        {[-0.24, 0.24].map((z, i) => (
          <mesh key={`santa-beard-${i}`} position={[0.54, 1.82, z]} scale={[1.1, 1.18, 0.78]} castShadow>
            <sphereGeometry args={[0.34, 16, 14]} />
            <meshStandardMaterial color="#fffaf0" roughness={0.92} />
          </mesh>
        ))}
        <mesh position={[0.64, 1.92, 0]} scale={[1.02, 1.32, 0.92]} castShadow>
          <sphereGeometry args={[0.38, 18, 14]} />
          <meshStandardMaterial color="#fffaf0" roughness={0.92} />
        </mesh>
        {[-0.26, 0.26].map((z) => (
          <mesh key={`brow-${z}`} position={[0.58, 2.42, z]} rotation={[0, 0, z * 0.5]}>
            <boxGeometry args={[0.18, 0.035, 0.035]} />
            <meshStandardMaterial color="#f5f1df" />
          </mesh>
        ))}
        <mesh position={[0.05, 1.28, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 1.22, 10]} />
          <meshStandardMaterial color="#2d2724" metalness={0.18} roughness={0.5} />
        </mesh>
        <mesh position={[0.05, 1.28, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.14, 0.09, 12]} />
          <meshStandardMaterial color="#d2a75c" metalness={0.6} roughness={0.25} />
        </mesh>
        {[-0.58, 0.58].map((z) => (
          <group key={`santa-mitten-${z}`} position={[0.05, 1.15, z]} rotation={[0.1, 0, z > 0 ? -0.48 : 0.48]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.16, 0.13, 0.72, 10]} />
              <meshStandardMaterial color="#a72d35" roughness={0.58} />
            </mesh>
            <mesh position={[0, 0.34, 0]} castShadow>
              <sphereGeometry args={[0.19, 12, 12]} />
              <meshStandardMaterial color="#e9e4d1" roughness={0.8} />
            </mesh>
          </group>
        ))}
        <mesh position={[0.25, 2.05, 0.42]}><boxGeometry args={[0.16, 0.1, 0.12]} /><meshStandardMaterial color="#4b2a24" /></mesh>
        <mesh position={[0.25, 2.05, -0.42]}><boxGeometry args={[0.16, 0.1, 0.12]} /><meshStandardMaterial color="#4b2a24" /></mesh>
        {[-0.85, -0.35, 0.15, 0.65].map((x, i) => (
          <group key={x} position={[x, 0.98, -0.58]}>
            <mesh castShadow><boxGeometry args={[0.42, 0.38, 0.38]} /><meshStandardMaterial color={i % 2 ? '#d0a64c' : '#326f65'} /></mesh>
            <mesh position={[0, 0.22, 0]}><boxGeometry args={[0.46, 0.05, 0.42]} /><meshStandardMaterial color="#f2dfb2" /></mesh>
          </group>
        ))}
      </group>
    </group>
  )
}
