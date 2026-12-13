import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function MiniPine({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.35, 0]}><cylinderGeometry args={[0.12, 0.16, 0.7, 8]} /><meshStandardMaterial color="#6b4028" /></mesh>
      <mesh position={[0, 1.35, 0]}><coneGeometry args={[0.85, 2.1, 10]} /><meshStandardMaterial color="#1d5a43" roughness={0.8} /></mesh>
      <mesh position={[0, 0.95, 0]}><coneGeometry args={[1.05, 1.3, 10]} /><meshStandardMaterial color="#245f48" roughness={0.8} /></mesh>
    </group>
  )
}

function Snowman({ position }) {
  return (
    <group position={position} scale={0.75}>
      <mesh position={[0, 0.75, 0]}><sphereGeometry args={[0.75, 16, 16]} /><meshStandardMaterial color="#f4f8f8" roughness={0.7} /></mesh>
      <mesh position={[0, 1.55, 0]}><sphereGeometry args={[0.55, 16, 16]} /><meshStandardMaterial color="#f7fbfb" roughness={0.7} /></mesh>
      <mesh position={[0, 1.72, 0.48]} rotation={[Math.PI / 2, 0, 0]}><coneGeometry args={[0.09, 0.5, 10]} /><meshStandardMaterial color="#d88a32" /></mesh>
      <mesh position={[0, 2.08, 0]}><cylinderGeometry args={[0.62, 0.62, 0.08, 16]} /><meshStandardMaterial color="#3d2c28" /></mesh>
      <mesh position={[0, 2.32, 0]}><cylinderGeometry args={[0.38, 0.38, 0.5, 16]} /><meshStandardMaterial color="#3d2c28" /></mesh>
    </group>
  )
}

function Lantern({ position }) {
  const light = useRef()
  useFrame((state) => {
    if (light.current) light.current.intensity = 5 + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.5
  })
  return (
    <group position={position}>
      <mesh position={[0, 1.2, 0]}><cylinderGeometry args={[0.06, 0.08, 2.4, 8]} /><meshStandardMaterial color="#263a48" metalness={0.7} /></mesh>
      <group position={[0, 2.45, 0]}>
        <mesh><boxGeometry args={[0.5, 0.55, 0.5]} /><meshStandardMaterial color="#ffd98a" emissive="#ffb43b" emissiveIntensity={2} /></mesh>
        <mesh position={[0, 0.38, 0]}><coneGeometry args={[0.42, 0.25, 4]} /><meshStandardMaterial color="#263a48" /></mesh>
        <pointLight ref={light} color="#ffb84d" intensity={5} distance={7} decay={2} />
      </group>
    </group>
  )
}

function CandyCane({ position, rotation = 0, scale = 1 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={scale}>
      <mesh position={[0, 1.08, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, 2.16, 10]} />
        <meshStandardMaterial color="#f9f4df" roughness={0.4} />
      </mesh>
      {[-0.72, -0.24, 0.24, 0.72].map((y) => (
        <mesh key={y} position={[0, y + 1.08, 0.092]} rotation={[0, 0, Math.PI / 4]} castShadow>
          <boxGeometry args={[0.035, 0.42, 0.04]} />
          <meshStandardMaterial color="#c72f3a" roughness={0.38} />
        </mesh>
      ))}
      <mesh position={[0, 2.08, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
        <torusGeometry args={[0.42, 0.09, 10, 18, Math.PI]} />
        <meshStandardMaterial color="#f9f4df" roughness={0.4} />
      </mesh>
    </group>
  )
}

function SmallReindeer({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={0.55}>
      <mesh position={[0, 0.75, 0]} castShadow>
        <capsuleGeometry args={[0.32, 0.72, 6, 10]} />
        <meshStandardMaterial color="#8b5a3d" roughness={0.72} />
      </mesh>
      <mesh position={[0.58, 1.12, 0]} castShadow>
        <sphereGeometry args={[0.38, 12, 12]} />
        <meshStandardMaterial color="#9b6746" roughness={0.68} />
      </mesh>
      <mesh position={[0.82, 1.12, 0]}>
        <sphereGeometry args={[0.09, 10, 10]} />
        <meshStandardMaterial color="#b72d35" emissive="#df3a43" emissiveIntensity={1.4} />
      </mesh>
      {[-0.22, 0.22].map((z) => (
        <group key={z} position={[0.35, 1.48, z]} rotation={[z, 0, -0.2]}>
          <mesh><cylinderGeometry args={[0.025, 0.025, 0.62, 8]} /><meshStandardMaterial color="#d1b07a" /></mesh>
          <mesh position={[0, 0.24, 0.08]} rotation={[0.6, 0, 0.35]}><cylinderGeometry args={[0.018, 0.018, 0.28, 8]} /><meshStandardMaterial color="#d1b07a" /></mesh>
        </group>
      ))}
      {[-0.28, 0.28].map((z) => [-0.34, 0.34].map((x) => (
        <mesh key={`${z}-${x}`} position={[x, 0.28, z]} castShadow>
          <cylinderGeometry args={[0.055, 0.075, 0.58, 8]} />
          <meshStandardMaterial color="#704331" />
        </mesh>
      )))}
      <mesh position={[0.02, 1.02, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <torusGeometry args={[0.34, 0.038, 8, 20]} />
        <meshStandardMaterial color="#c9a85d" metalness={0.38} />
      </mesh>
    </group>
  )
}

function Wreath({ position, rotation = 0, scale = 1 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={scale}>
      <mesh castShadow>
        <torusGeometry args={[0.62, 0.16, 10, 24]} />
        <meshStandardMaterial color="#225a41" roughness={0.82} />
      </mesh>
      {[
        [0.42, 0.42, '#c12f38'],
        [-0.42, 0.42, '#d8ad57'],
        [0.42, -0.42, '#d8ad57'],
        [-0.42, -0.42, '#c12f38'],
      ].map(([x, y, color], index) => (
        <mesh key={index} position={[x, y, 0.15]}>
          <sphereGeometry args={[0.09, 10, 10]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} />
        </mesh>
      ))}
      <mesh position={[0, -0.62, 0.02]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.22, 0.22, 0.08]} />
        <meshStandardMaterial color="#b72d35" roughness={0.5} />
      </mesh>
    </group>
  )
}

function StarTrail({ position }) {
  return (
    <group position={position}>
      {[
        [0, 0.7, 0, 0.26],
        [0.9, 0.55, 0.2, 0.18],
        [1.8, 0.75, -0.1, 0.22],
        [2.7, 0.5, 0.15, 0.16],
        [3.6, 0.7, -0.05, 0.2],
      ].map(([x, y, z, scale], index) => (
        <mesh key={index} position={[x, y, z]} rotation={[0, 0, Math.PI / 4]} scale={scale}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#ffe69a" emissive="#ffc84a" emissiveIntensity={2.4} roughness={0.2} />
        </mesh>
      ))}
    </group>
  )
}

function Bench({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={0.85}>
      {[-0.72, 0.72].map((x) => (
        <mesh key={x} position={[x, 0.55, 0]} castShadow>
          <boxGeometry args={[0.12, 1.1, 0.12]} />
          <meshStandardMaterial color="#4d3428" roughness={0.72} />
        </mesh>
      ))}
      <mesh position={[0, 0.72, 0]} castShadow>
        <boxGeometry args={[1.9, 0.14, 0.62]} />
        <meshStandardMaterial color="#75472f" roughness={0.86} metalness={0.04} />
      </mesh>
      <mesh position={[0, 1.18, -0.27]} castShadow>
        <boxGeometry args={[1.9, 0.62, 0.12]} />
        <meshStandardMaterial color="#68402a" roughness={0.88} metalness={0.04} />
      </mesh>
    </group>
  )
}

function HolidayCart({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={0.82}>
      <mesh position={[0, 0.85, 0]} castShadow>
        <boxGeometry args={[2.2, 1.25, 1.35]} />
        <meshStandardMaterial color="#70402f" roughness={0.68} />
      </mesh>
      <mesh position={[0, 1.62, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <boxGeometry args={[2.55, 0.12, 1.55]} />
        <meshStandardMaterial color="#c9a45c" roughness={0.6} />
      </mesh>
      {[-0.78, 0.78].map((x) => (
        <mesh key={x} position={[x, 0.28, 0.72]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.38, 0.07, 8, 18]} />
          <meshStandardMaterial color="#3c3028" roughness={0.58} />
        </mesh>
      ))}
      {[-0.65, 0, 0.65].map((x, i) => (
        <mesh key={i} position={[x, 1.1, 0.7]} castShadow>
          <sphereGeometry args={[0.18, 10, 10]} />
          <meshStandardMaterial color={['#b72d35', '#d4b457', '#398168'][i]} />
        </mesh>
      ))}
    </group>
  )
}

function FestivalFence({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {[-1.4, 1.4].map((x) => (
        <mesh key={x} position={[x, 0.55, 0]} castShadow>
          <boxGeometry args={[0.12, 1.1, 0.12]} />
          <meshStandardMaterial color="#5f402c" roughness={0.75} />
        </mesh>
      ))}
      <mesh position={[0, 0.75, 0]} castShadow>
        <boxGeometry args={[3, 0.1, 0.1]} />
        <meshStandardMaterial color="#8a5b3b" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.38, 0]} castShadow>
        <boxGeometry args={[3, 0.08, 0.08]} />
        <meshStandardMaterial color="#a8734d" roughness={0.75} />
      </mesh>
    </group>
  )
}

function LightPost({ position, color = '#ffd58a' }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.05, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.09, 2.1, 8]} />
        <meshStandardMaterial color="#30282a" metalness={0.78} roughness={0.28} />
      </mesh>
      <mesh position={[0, 2.12, 0]} castShadow>
        <sphereGeometry args={[0.18, 12, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={3.2} />
      </mesh>
      <mesh position={[0, 2.34, 0]}>
        <coneGeometry args={[0.28, 0.24, 8]} />
        <meshStandardMaterial color="#30282a" metalness={0.72} />
      </mesh>
      <pointLight position={[0, 2.12, 0]} color={color} intensity={4.5} distance={5.5} decay={2} />
    </group>
  )
}

function WoodCrate({ position, scale = 1, color = '#6d472f' }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.25, 0.95, 1.05]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      {[-0.38, 0.38].map((x) => (
        <mesh key={x} position={[x, 0, 0.535]}>
          <boxGeometry args={[0.09, 0.98, 0.04]} />
          <meshStandardMaterial color="#4e3325" roughness={0.92} />
        </mesh>
      ))}
      <mesh position={[0, 0.48, 0]}>
        <boxGeometry args={[1.28, 0.08, 1.08]} />
        <meshStandardMaterial color="#80604a" roughness={0.9} />
      </mesh>
    </group>
  )
}

function BellCluster({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {[-0.72, 0, 0.72].map((x, i) => (
        <group key={x} position={[x, 1.15 + (i % 2) * 0.18, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.22, 12, 12, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
            <meshStandardMaterial color="#d2a84d" metalness={0.82} roughness={0.22} />
          </mesh>
          <mesh position={[0, -0.19, 0]}>
            <sphereGeometry args={[0.055, 8, 8]} />
            <meshStandardMaterial color="#704725" metalness={0.68} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 1.72, 0]}>
        <boxGeometry args={[2.2, 0.07, 0.07]} />
        <meshStandardMaterial color="#6f392f" metalness={0.32} />
      </mesh>
    </group>
  )
}

function SnowArch({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {[-1.65, 1.65].map((x) => (
        <mesh key={x} position={[x, 1.45, 0]} castShadow>
          <boxGeometry args={[0.28, 2.9, 0.28]} />
          <meshStandardMaterial color="#7e302f" roughness={0.82} />
        </mesh>
      ))}
      <mesh position={[0, 2.85, 0]} castShadow>
        <torusGeometry args={[1.65, 0.14, 10, 28, Math.PI]} />
        <meshStandardMaterial color="#7e302f" roughness={0.82} />
      </mesh>
      {[-1.2, -0.4, 0.4, 1.2].map((x, i) => (
        <mesh key={x} position={[x, 3.15 - Math.abs(x) * 0.08, 0.02]}>
          <sphereGeometry args={[0.13, 10, 10]} />
          <meshStandardMaterial color={i % 2 ? '#f2dfb2' : '#b72d35'} emissive={i % 2 ? '#9a7a38' : '#6a171c'} emissiveIntensity={0.35} />
        </mesh>
      ))}
    </group>
  )
}

function WrappedPile({ position, scale = 1, onGift }) {
  const wishes = [
    { kicker: 'Món quà may mắn', title: 'An lành & Bình yên', message: 'Chúc bạn bước sang ngày mai với trái tim nhẹ nhàng, nhiều may mắn và thật nhiều nụ cười.' },
    { kicker: 'Món quà hy vọng', title: 'Ước mơ thành hiện thực', message: 'Chúc ước mơ bạn đang ấp ủ sớm nở hoa, và mỗi nỗ lực đều được đáp lại bằng điều tốt đẹp.' },
    { kicker: 'Món quà tình thân', title: 'Gia đình ấm áp', message: 'Chúc ngôi nhà của bạn luôn tràn ngập tiếng cười, sự quan tâm và những khoảnh khắc sum vầy.' },
    { kicker: 'Món quà thành công', title: 'Rực rỡ phía trước', message: 'Chúc bạn tự tin tiến về phía trước, mở ra những cơ hội mới và thành công trên hành trình của mình.' },
  ]
  return (
    <group position={position} scale={scale}>
      {[[-0.55, 0.55, '#b72d35'], [0.55, 0.62, '#d8b84d'], [0, 0.38, '#3f8068'], [-0.15, 1.1, '#a5a0c9']].map(([x, y, color], i) => (
        <group
          key={i}
          position={[x, y, i % 2 ? 0.15 : -0.15]}
          onClick={(event) => { event.stopPropagation(); onGift?.(wishes[i]) }}
        >
          <mesh castShadow><boxGeometry args={[0.72, 0.68, 0.66]} /><meshStandardMaterial color={color} roughness={0.48} /></mesh>
          <mesh position={[0, 0, 0.34]}><boxGeometry args={[0.12, 0.7, 0.05]} /><meshStandardMaterial color="#f2dfb2" /></mesh>
          <mesh position={[0, 0.35, 0]}><boxGeometry args={[0.75, 0.08, 0.69]} /><meshStandardMaterial color="#f2dfb2" /></mesh>
        </group>
      ))}
    </group>
  )
}

export default function Decorations({ onInteract, onGift }) {
  return (
    <group>
      <MiniPine position={[-5, 0, 9]} scale={0.8} />
      <MiniPine position={[5, 0, 9]} scale={0.8} />
      <MiniPine position={[-16, 0, 4]} scale={0.72} />
      <MiniPine position={[16, 0, 4]} scale={0.72} />
      <MiniPine position={[-11, 0, -9]} scale={0.65} />
      <MiniPine position={[11, 0, -9]} scale={0.65} />
      {[
        [-24, 0, -15], [-24, 0, -8], [-24, 0, 0], [-24, 0, 8], [-24, 0, 16],
        [24, 0, -15], [24, 0, -8], [24, 0, 0], [24, 0, 8], [24, 0, 16],
        [-17, 0, -21], [-9, 0, -24], [9, 0, -24], [17, 0, -21],
      ].map((position, i) => (
        <MiniPine key={`edge-pine-${i}`} position={position} scale={0.58 + (i % 3) * 0.08} />
      ))}
      <Snowman position={[-4.8, 0, -5]} />
      <Snowman position={[5.4, 0, -4.2]} />
      <Snowman position={[-19, 0, 5]} />
      <Snowman position={[18, 0, 6]} />
      <Snowman position={[-12, 0, -15]} />
      <Snowman position={[12.5, 0, -14]} />
      <Lantern position={[-7, 0, 4]} />
      <Lantern position={[7, 0, 4]} />
      <Lantern position={[-3.5, 0, 12]} />
      <Lantern position={[3.5, 0, 12]} />
      <CandyCane position={[-12, 0, 10]} rotation={0.2} scale={0.9} />
      <CandyCane position={[12, 0, 10]} rotation={-0.2} scale={0.9} />
      <CandyCane position={[-15, 0, -1]} rotation={0.45} scale={0.75} />
      <CandyCane position={[15, 0, -1]} rotation={-0.45} scale={0.75} />
      <CandyCane position={[-8, 0, 13]} rotation={0.18} scale={0.68} />
      <CandyCane position={[8, 0, 13]} rotation={-0.18} scale={0.68} />
      <CandyCane position={[-20, 0, 11]} rotation={0.5} scale={0.62} />
      <CandyCane position={[20, 0, 10]} rotation={-0.5} scale={0.62} />
      <SmallReindeer position={[-6.2, 0, -8]} rotation={0.7} />
      <SmallReindeer position={[6.4, 0, 8.5]} rotation={-2.5} />
      <Wreath position={[-9.5, 2.1, 7.8]} rotation={0.75} scale={0.8} />
      <Wreath position={[9.5, 2.1, 7.8]} rotation={-0.75} scale={0.8} />
      <Wreath position={[13, 2.05, -3.1]} rotation={-0.25} scale={0.72} />
      <StarTrail position={[-18, 0, 13]} />
      <StarTrail position={[14, 0, -13]} />
      <Bench position={[-4.2, 0, 7.8]} rotation={-0.08} />
      <Bench position={[4.2, 0, 7.8]} rotation={0.08} />
      <Bench position={[-10, 0, -5]} rotation={0.85} />
      <Bench position={[10, 0, -5]} rotation={-0.85} />
      <Bench position={[-19, 0, 14]} rotation={0.2} />
      <Bench position={[19, 0, 14]} rotation={-0.2} />
      <Bench position={[-21, 0, 2]} rotation={Math.PI / 2} />
      <Bench position={[21, 0, 2]} rotation={-Math.PI / 2} />
      <Bench position={[-3.5, 0, -15]} rotation={0} />
      <Bench position={[3.5, 0, -15]} rotation={0} />
      <HolidayCart position={[-13.5, 0, 8]} rotation={0.15} />
      <HolidayCart position={[13.5, 0, 8]} rotation={-0.15} />
      <FestivalFence position={[-6, 0, 15]} rotation={0.12} />
      <FestivalFence position={[6, 0, 15]} rotation={-0.12} />
      <FestivalFence position={[-15, 0, -13]} rotation={0.32} />
      <FestivalFence position={[15, 0, -13]} rotation={-0.32} />
      <FestivalFence position={[-21, 0, -5]} rotation={Math.PI / 2} />
      <FestivalFence position={[21, 0, -5]} rotation={Math.PI / 2} />
      <FestivalFence position={[-21, 0, 12]} rotation={Math.PI / 2} />
      <FestivalFence position={[21, 0, 12]} rotation={Math.PI / 2} />
      <WrappedPile position={[-2.5, 0, -4]} scale={0.8} onGift={onGift} />
      <WrappedPile position={[3.2, 0, 6]} scale={0.72} onGift={onGift} />
      <WrappedPile position={[16, 0, -6]} scale={0.68} onGift={onGift} />
      <WrappedPile position={[-16, 0, 1]} scale={0.68} onGift={onGift} />
      <WrappedPile position={[-23, 0, 8]} scale={0.55} onGift={onGift} />
      <WrappedPile position={[23, 0, 8]} scale={0.55} onGift={onGift} />
      <WrappedPile position={[0, 0, 16]} scale={0.64} onGift={onGift} />
      <WrappedPile position={[0, 0, -16]} scale={0.58} onGift={onGift} />

      {[
        [-22, 0, -11], [-18, 0, -18], [-11, 0, -21],
        [22, 0, -11], [18, 0, -18], [11, 0, -21],
        [-23, 0, 16], [23, 0, 16], [-7, 0, 20], [7, 0, 20],
      ].map((position, i) => (
        <LightPost key={`post-${i}`} position={position} color={i % 3 === 0 ? '#ffb76a' : i % 3 === 1 ? '#ffe89a' : '#fff4dc'} />
      ))}

      {[
        [-19, 0, -1], [-16, 0, -15], [-8, 0, 18],
        [19, 0, -1], [16, 0, -15], [8, 0, 18],
      ].map((position, i) => (
        <WoodCrate key={`crate-${i}`} position={position} scale={i % 2 ? 0.75 : 0.9} color={i % 3 ? '#72472f' : '#8a5b3d'} />
      ))}

      {[
        [-12, 0, 4], [12, 0, 4], [-12, 0, -12], [12, 0, -12],
      ].map((position, i) => (
        <BellCluster key={`bell-${i}`} position={position} rotation={i % 2 ? -0.35 : 0.35} />
      ))}

      <SnowArch position={[0, 0, 18]} rotation={0} />
      <SnowArch position={[0, 0, -18]} rotation={Math.PI} />

      <group position={[-2.5, 0, 14]} scale={0.85} onClick={(event) => { event.stopPropagation(); onInteract?.('Một cây thông nhỏ dành riêng cho bạn') }}>
        <mesh position={[0, 0.35, 0]}><cylinderGeometry args={[0.12, 0.16, 0.7, 8]} /><meshStandardMaterial color="#66412b" /></mesh>
        {[0.95, 1.45, 1.9].map((y, index) => (
          <mesh key={y} position={[0, y, 0]}><coneGeometry args={[1.05 - index * 0.18, 1.15, 10]} /><meshStandardMaterial color={index === 1 ? '#2d7052' : '#1f6046'} roughness={0.78} /></mesh>
        ))}
        {[[0, 1.25, 0.78], [0.45, 1.6, 0.35], [-0.48, 1.02, 0.42], [0.2, 1.95, 0.18]].map((position, index) => (
          <mesh key={index} position={position}><sphereGeometry args={[0.09, 8, 8]} /><meshStandardMaterial color={index % 2 ? '#d7b45b' : '#c62f3a'} emissive={index % 2 ? '#b38a35' : '#70151c'} emissiveIntensity={0.35} /></mesh>
        ))}
        <mesh position={[0, 2.45, 0]} rotation={[0, 0, Math.PI / 4]}><octahedronGeometry args={[0.34, 0]} /><meshStandardMaterial color="#ffe18a" emissive="#ffc94c" emissiveIntensity={2} />
        </mesh>
      </group>

      {[-10, -7, 7, 10].map((x, i) => (
        <group
          key={x}
          position={[x, 0.55, i % 2 ? -7 : 12]}
          onClick={(event) => {
            event.stopPropagation()
            onGift?.({
              kicker: `Gói quà Giáng Sinh ${i + 1}`,
              title: ['Niềm vui mỗi ngày', 'Sức khỏe dồi dào', 'Hạnh phúc trọn vẹn', 'Thành công rực rỡ'][i],
              message: [
                'Chúc bạn tìm thấy niềm vui trong những điều nhỏ bé và mỗi ngày đều có một lý do để mỉm cười.',
                'Chúc bạn luôn khỏe mạnh, tràn đầy năng lượng và giữ được bình an trong tâm hồn.',
                'Chúc tình yêu, ấm áp và hạnh phúc luôn ở bên bạn trong mùa Giáng Sinh này.',
                'Chúc mọi kế hoạch của bạn thuận lợi, thành công và vượt qua mọi thử thách rực rỡ.',
              ][i],
            })
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[1.1, 0.95, 1]} />
            <meshStandardMaterial color={i % 2 ? '#b72d35' : '#d7b84b'} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.49, 0]}><boxGeometry args={[1.16, 0.08, 1.06]} /><meshStandardMaterial color="#f2dfb2" /></mesh>
          <mesh position={[0, 0, 0.51]}><boxGeometry args={[0.15, 0.97, 0.05]} /><meshStandardMaterial color="#f2dfb2" /></mesh>
        </group>
      ))}

      {[-14, 14].map((x) => (
        <group key={x} position={[x, 0.7, 9]} rotation={[0, x < 0 ? 0.2 : -0.2, 0]}>
          <mesh><torusGeometry args={[0.45, 0.09, 8, 24]} /><meshStandardMaterial color="#b82e34" roughness={0.4} /></mesh>
          <mesh position={[0, -0.65, 0]}><coneGeometry args={[0.1, 0.6, 8]} /><meshStandardMaterial color="#c33d42" /></mesh>
        </group>
      ))}
    </group>
  )
}
