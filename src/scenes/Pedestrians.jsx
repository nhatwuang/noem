import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function Person({ coat, type = 'visitor', phase = 0, route = 0, scale = 0.82 }) {
  const group = useRef()
  const leftArm = useRef()
  const rightArm = useRef()

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime * (0.09 + route * 0.006) + phase
    const lane = route % 8
    const routes = [
      { cx: 0, cz: 0, rx: 19.5, rz: 17.5 },
      { cx: 0, cz: 0, rx: 21.5, rz: 19.5 },
      { cx: -10, cz: 0, rx: 8.5, rz: 14.5 },
      { cx: 10, cz: 0, rx: 8.5, rz: 14.5 },
      { cx: 0, cz: -10, rx: 15.5, rz: 7.5 },
      { cx: 0, cz: 10, rx: 15.5, rz: 7.5 },
      { cx: -17, cz: 5, rx: 5.5, rz: 11.5 },
      { cx: 17, cz: -5, rx: 5.5, rz: 11.5 },
    ]
    const path = routes[lane]
    let x = path.cx + Math.cos(t) * path.rx
    let z = path.cz + Math.sin(t) * path.rz
    const obstacles = [
      [-10.5, 6.5, 3.4], [-14.5, -2, 3.6], [-9.5, -10.5, 3],
      [10.5, 6.5, 3.4], [14.5, -2, 3.6], [9.5, -10.5, 3],
      [0, 0, 6.2], [-6.2, 3.5, 2.4], [6.2, 3.5, 2.4],
      [-7.2, -3.8, 2.4], [7.2, -3.8, 2.4],
    ]
    for (const [obstacleX, obstacleZ, radius] of obstacles) {
      const dxObstacle = x - obstacleX
      const dzObstacle = z - obstacleZ
      const distance = Math.sqrt(dxObstacle * dxObstacle + dzObstacle * dzObstacle)
      if (distance < radius) {
        const distanceSafe = distance || 0.001
        const push = radius - distance + 0.45
        x += (dxObstacle / distanceSafe) * push
        z += (dzObstacle / distanceSafe) * push
      }
    }
    const dx = -path.rx * Math.sin(t)
    const dz = path.rz * Math.cos(t)
    group.current.position.set(x, 0.02, z)
    group.current.rotation.y = Math.atan2(dx, dz)
    if (leftArm.current && rightArm.current) {
      const walk = Math.sin(state.clock.elapsedTime * 5.2 + phase) * 0.28
      leftArm.current.rotation.x = walk
      rightArm.current.rotation.x = -walk
    }
  })

  return (
    <group ref={group} scale={scale}>
      <mesh position={[0, 1.05, 0]} castShadow>
        <cylinderGeometry args={[0.38, 0.48, 1.55, 10]} />
        <meshStandardMaterial color={coat} roughness={0.72} />
      </mesh>
      <mesh position={[0, 2.05, 0]} castShadow>
        <sphereGeometry args={[0.34, 14, 14]} />
        <meshStandardMaterial color="#dfb18d" roughness={0.68} />
      </mesh>
      <mesh position={[0, 2.38, 0]} castShadow>
        <sphereGeometry args={[0.36, 12, 10]} />
        <meshStandardMaterial color={coat} roughness={0.82} />
      </mesh>
      <mesh position={[0, 2.58, 0]} castShadow>
        <cylinderGeometry args={[0.41, 0.41, 0.08, 14]} />
        <meshStandardMaterial color="#f3ead5" roughness={0.78} />
      </mesh>
      {[-0.23, 0.23].map((x) => (
        <mesh key={x} position={[x, 0.28, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.11, 0.56, 8]} />
          <meshStandardMaterial color="#35282a" roughness={0.75} />
        </mesh>
      ))}
      <group ref={leftArm} position={[-0.48, 1.42, 0]} rotation={[0, 0, -0.16]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.1, 0.12, 0.95, 8]} />
          <meshStandardMaterial color={coat} roughness={0.72} />
        </mesh>
      </group>
      <group ref={rightArm} position={[0.48, 1.42, 0]} rotation={[0, 0, 0.16]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.1, 0.12, 0.95, 8]} />
          <meshStandardMaterial color={coat} roughness={0.72} />
        </mesh>
      </group>
      {type === 'gift' && (
        <group position={[0.68, 0.95, 0.18]}>
          <mesh castShadow>
            <boxGeometry args={[0.48, 0.44, 0.42]} />
            <meshStandardMaterial color="#b72d35" roughness={0.48} />
          </mesh>
          <mesh position={[0, 0, 0.22]}><boxGeometry args={[0.08, 0.46, 0.03]} /><meshStandardMaterial color="#f2dfb2" /></mesh>
        </group>
      )}
      {type === 'treat' && (
        <group position={[0.62, 1.05, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.38, 0.42, 0.38]} />
            <meshStandardMaterial color="#d6ad58" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.28, 0]}><torusGeometry args={[0.12, 0.025, 6, 12]} /><meshStandardMaterial color="#f2dfb2" /></mesh>
        </group>
      )}
      {type === 'mail' && (
        <group position={[0.62, 1.05, 0.12]}>
          <mesh castShadow>
            <boxGeometry args={[0.58, 0.42, 0.08]} />
            <meshStandardMaterial color="#efe3bd" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.05]}><boxGeometry args={[0.38, 0.025, 0.02]} /><meshStandardMaterial color="#8a4a43" /></mesh>
        </group>
      )}
    </group>
  )
}

function StreetVendor({ position, rotation = 0, color = '#a82e35' }) {
  const cart = useRef()
  useFrame((state) => {
    if (!cart.current) return
    cart.current.position.y = 0.02 + Math.sin(state.clock.elapsedTime * 1.4) * 0.018
  })
  return (
    <group ref={cart} position={position} rotation={[0, rotation, 0]} scale={0.72}>
      <group position={[0, 0, -0.95]}>
        <mesh position={[0, 1.05, 0]} castShadow>
          <cylinderGeometry args={[0.38, 0.48, 1.55, 10]} />
          <meshStandardMaterial color={color} roughness={0.72} />
        </mesh>
        <mesh position={[0, 2.05, 0]} castShadow>
          <sphereGeometry args={[0.34, 14, 14]} />
          <meshStandardMaterial color="#dfb18d" roughness={0.68} />
        </mesh>
        <mesh position={[0, 2.38, 0]} castShadow>
          <cylinderGeometry args={[0.36, 0.36, 0.18, 12]} />
          <meshStandardMaterial color="#f3ead5" roughness={0.82} />
        </mesh>
      </group>
      <mesh position={[0, 0.72, 0.95]} castShadow>
        <boxGeometry args={[1.8, 1.15, 1.1]} />
        <meshStandardMaterial color="#70442f" roughness={0.82} />
      </mesh>
      <mesh position={[0, 1.36, 0.95]} castShadow>
        <boxGeometry args={[2.05, 0.12, 1.25]} />
        <meshStandardMaterial color="#e5cb8c" roughness={0.58} />
      </mesh>
      {[-0.72, 0.72].map((x) => (
        <mesh key={x} position={[x, 0.28, 1.48]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.28, 0.06, 8, 18]} />
          <meshStandardMaterial color="#302825" roughness={0.62} />
        </mesh>
      ))}
    </group>
  )
}

export default function Pedestrians() {
  const people = useMemo(() => {
    const coats = ['#b72d35', '#2e6f55', '#c69a48', '#6d74a1', '#d58a50', '#8e3d55', '#d7e1dd', '#9e2d4a']
    const types = ['gift', 'treat', 'visitor', 'mail']
    return Array.from({ length: 52 }, (_, i) => ({
      coat: coats[i % coats.length],
      type: types[i % types.length],
      phase: i * (Math.PI * 2 / 52),
      route: i % 8,
      scale: i % 9 === 0 ? 0.68 : i % 11 === 0 ? 0.94 : 0.82,
    }))
  }, [])

  return (
    <group>
      {people.map((person, i) => <Person key={i} {...person} />)}
      <StreetVendor position={[10.5, 0, 9]} rotation={-0.4} color="#b72d35" />
      <StreetVendor position={[-10.5, 0, 9]} rotation={0.4} color="#34745f" />
    </group>
  )
}
