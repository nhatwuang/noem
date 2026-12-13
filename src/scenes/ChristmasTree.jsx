import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

const ornamentColors = ['#c9343e', '#ffd56a', '#58a6a1', '#aa66d1', '#fff4db', '#2f83a8']

function Pine({ y, radius, height, shade, index }) {
  return (
    <group position={[0, y, 0]} castShadow>
      <mesh castShadow receiveShadow>
        <coneGeometry args={[radius, height, 28, 7]} />
        <meshStandardMaterial color={shade} roughness={0.68} metalness={0.02} />
      </mesh>
      {Array.from({ length: 16 }).map((_, branch) => {
        const angle = (branch / 16) * Math.PI * 2 + index * 0.19
        const branchRadius = radius * (0.42 + (branch % 3) * 0.13)
        return (
          <mesh
            key={branch}
            position={[Math.cos(angle) * branchRadius, -height * 0.16 + (branch % 2) * 0.12, Math.sin(angle) * branchRadius]}
            rotation={[0.2 * Math.sin(angle), angle + Math.PI / 2, 0.22]}
            castShadow
          >
            <coneGeometry args={[radius * 0.13, height * 0.58, 9]} />
            <meshStandardMaterial color={branch % 2 ? '#236347' : '#2d7352'} roughness={0.78} />
          </mesh>
        )
      })}
      {Array.from({ length: 44 }).map((_, needle) => {
        const angle = needle * 2.399 + index * 0.47
        const level = (needle % 11) / 11
        const needleRadius = radius * (0.78 - level * 0.48)
        const needleY = y + level * height * 0.72 - height * 0.34
        return (
          <mesh
            key={`needle-${needle}`}
            position={[Math.cos(angle) * needleRadius, needleY - y, Math.sin(angle) * needleRadius]}
            rotation={[0.16, angle, 0.18]}
            castShadow
          >
            <coneGeometry args={[radius * 0.085, height * 0.42, 7]} />
            <meshStandardMaterial color={needle % 3 ? '#1d5d43' : '#286c50'} roughness={0.82} />
          </mesh>
        )
      })}
    </group>
  )
}

export default function ChristmasTree({ onInteract, onGift, onWish }) {
  const group = useRef()
  const crownLight = useRef()
  const twinkles = useMemo(() => Array.from({ length: 28 }, (_, i) => {
    const angle = i * 2.399
    const y = 1.4 + (i % 10) * 0.82
    const radius = Math.max(0.5, 3.25 - y * 0.24)
    return { angle, y, radius, size: i % 4 === 0 ? 0.11 : 0.065, delay: i * 0.31 }
  }), [])
  const lights = useMemo(() => Array.from({ length: 84 }, (_, i) => {
    const y = 1.25 + (i % 21) * 0.42
    const radius = Math.max(0.22, 3.28 - y * 0.27)
    const angle = i * 2.399 + y * 0.13
    return { angle, y, radius, color: ornamentColors[i % ornamentColors.length], size: i % 7 === 0 ? 0.12 : 0.075 }
  }), [])
  const ornaments = useMemo(() => Array.from({ length: 42 }, (_, i) => {
    const y = 2.2 + (i % 14) * 0.55
    const radius = Math.max(0.5, 3.15 - y * 0.245)
    const angle = i * 2.137
    return { angle, y, radius, color: ornamentColors[(i * 5) % ornamentColors.length], size: i % 5 === 0 ? 0.21 : 0.15 }
  }), [])

  useFrame((state) => {
    if (group.current) group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.18) * 0.025
    if (crownLight.current) {
      crownLight.current.intensity = 20 + Math.sin(state.clock.elapsedTime * 2.4) * 5
    }
  })

  return (
    <group
      ref={group}
      position={[0, 0, 0]}
      onClick={(event) => {
        event.stopPropagation()
        onInteract?.('A little Christmas wonder!')
        onWish?.()
      }}
    >
      <mesh position={[0, 0.65, 0]} castShadow>
        <cylinderGeometry args={[0.55, 0.75, 1.3, 12]} />
        <meshStandardMaterial color="#6a4028" roughness={0.9} />
      </mesh>
      <Pine y={2.25} radius={3.3} height={3.1} shade="#174d3a" index={0} />
      <Pine y={4.15} radius={2.85} height={3.1} shade="#1c563d" index={1} />
      <Pine y={6.05} radius={2.35} height={3.05} shade="#1a5a40" index={2} />
      <Pine y={7.75} radius={1.78} height={2.85} shade="#225e43" index={3} />
      <Pine y={9.18} radius={1.2} height={2.35} shade="#2a6848" index={4} />

      {[2.05, 3.55, 5.15, 6.75, 8.25].map((y, i) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, i * 0.72]} castShadow>
          <torusGeometry args={[Math.max(0.85, 3.2 - y * 0.27), 0.055, 8, 52]} />
          <meshStandardMaterial color={i % 2 ? '#f1e5b5' : '#c9a84a'} emissive={i % 2 ? '#7a6a35' : '#9a7730'} emissiveIntensity={0.65} metalness={0.72} roughness={0.22} />
        </mesh>
      ))}

      {lights.map((light, i) => (
        <mesh key={i} position={[Math.cos(light.angle) * light.radius, light.y, Math.sin(light.angle) * light.radius]} castShadow>
          <sphereGeometry args={[light.size, 10, 10]} />
          <meshStandardMaterial color={light.color} emissive={light.color} emissiveIntensity={2.8} roughness={0.18} />
        </mesh>
      ))}

      {twinkles.map((sparkle, i) => (
        <Float key={i} speed={2.4} floatIntensity={0.05} rotationIntensity={0.08}>
          <mesh
            position={[Math.cos(sparkle.angle) * sparkle.radius, sparkle.y, Math.sin(sparkle.angle) * sparkle.radius]}
            rotation={[0, sparkle.angle, Math.PI / 4]}
            scale={sparkle.size}
          >
            <octahedronGeometry args={[1, 0]} />
            <meshBasicMaterial color={i % 3 === 0 ? '#fff5bd' : '#ffe49a'} toneMapped={false} />
          </mesh>
        </Float>
      ))}

      {ornaments.map((ornament, i) => (
        <group key={i} position={[Math.cos(ornament.angle) * ornament.radius, ornament.y, Math.sin(ornament.angle) * ornament.radius]}>
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.32, 6]} />
            <meshStandardMaterial color="#d8bd72" metalness={0.75} roughness={0.22} />
          </mesh>
          <mesh castShadow>
            <sphereGeometry args={[ornament.size, 14, 14]} />
            <meshStandardMaterial color={ornament.color} emissive={ornament.color} emissiveIntensity={0.28} metalness={0.38} roughness={0.22} />
          </mesh>
          <mesh position={[0, ornament.size * 0.82, 0]}>
            <torusGeometry args={[ornament.size * 0.28, 0.018, 6, 10]} />
            <meshStandardMaterial color="#d7bc67" metalness={0.82} roughness={0.18} />
          </mesh>
        </group>
      ))}

      {[1.8, 3.55, 5.25, 7, 8.55].map((y, i) => (
        <mesh key={`snow-${y}`} position={[0, y, 0]} rotation={[Math.PI / 2, i * 0.32, 0]} castShadow>
          <torusGeometry args={[Math.max(0.8, 3.18 - y * 0.27), 0.085, 8, 48, Math.PI * 0.7]} />
          <meshStandardMaterial color="#eef6f3" roughness={0.82} />
        </mesh>
      ))}

      <Float speed={2} floatIntensity={0.12}>
        <group position={[0, 10.55, 0]}>
          <mesh><octahedronGeometry args={[0.62, 0]} /><meshStandardMaterial color="#ffe58a" emissive="#ffc94d" emissiveIntensity={3.2} metalness={0.72} roughness={0.16} /></mesh>
          <mesh position={[0.62, 0, 0]} rotation={[0, 0, Math.PI / 4]}><octahedronGeometry args={[0.28, 0]} /><meshStandardMaterial color="#ffd76a" emissive="#ffc94d" emissiveIntensity={2.2} metalness={0.65} /></mesh>
          <mesh position={[-0.62, 0, 0]} rotation={[0, 0, Math.PI / 4]}><octahedronGeometry args={[0.28, 0]} /><meshStandardMaterial color="#ffd76a" emissive="#ffc94d" emissiveIntensity={2.2} metalness={0.65} /></mesh>
          <mesh position={[0, 0.62, 0]}><octahedronGeometry args={[0.28, 0]} /><meshStandardMaterial color="#fff0a8" emissive="#ffc94d" emissiveIntensity={2.2} /></mesh>
          <mesh position={[0, -0.62, 0]}><octahedronGeometry args={[0.28, 0]} /><meshStandardMaterial color="#fff0a8" emissive="#ffc94d" emissiveIntensity={2.2} /></mesh>
          <pointLight ref={crownLight} color="#ffd56a" intensity={26} distance={11} decay={2} />
        </group>
      </Float>

      {[
        [-1.8, 0.75, 1.05, '#b72d35'], [0.2, 0.72, 1.7, '#d9a62a'], [1.8, 0.72, 0.65, '#326fa1'],
        [-1.15, 0.72, -1.35, '#4f9368'], [1.25, 0.72, -1.25, '#b72d35'], [0, 0.72, -2.1, '#d4a82e'],
      ].map(([x, y, z, color], i) => (
        <group
          key={i}
          position={[x, y, z]}
          rotation={[0, i * 0.7, 0]}
          onClick={(event) => {
            event.stopPropagation()
            onGift?.({
              kicker: 'Món quà dưới cây thông',
              title: ['Thật nhiều may mắn', 'Thật nhiều yêu thương', 'Thật nhiều bình an', 'Thật nhiều sức khỏe', 'Thật nhiều thành công', 'Thật nhiều niềm vui'][i],
              message: [
                'Chúc may mắn luôn đồng hành cùng bạn trong mọi lựa chọn và hành trình phía trước.',
                'Chúc người thân và những người bạn yêu quý luôn gần bên, trao cho bạn tình thương trọn vẹn.',
                'Chúc tâm hồn bạn luôn an yên, vượt qua mọi lo âu và đón nhận điều tốt đẹp.',
                'Chúc bạn có nhiều sức khỏe để sống trọn từng ngày và theo đuổi những điều mình yêu thích.',
                'Chúc các dự định của bạn được thực hiện, công việc suôn sẻ và thành quả rực rỡ.',
                'Chúc năm mới tràn ngập tiếng cười, những bất ngờ dễ thương và khoảnh khắc đáng nhớ.',
              ][i],
            })
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.95, 0.82, 0.75]} />
            <meshStandardMaterial color={color} roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.43, 0]}><boxGeometry args={[1.02, 0.08, 0.82]} /><meshStandardMaterial color="#f1dba3" /></mesh>
          <mesh position={[0, 0, 0.39]}><boxGeometry args={[0.14, 0.84, 0.03]} /><meshStandardMaterial color="#f1dba3" /></mesh>
        </group>
      ))}
    </group>
  )
}
