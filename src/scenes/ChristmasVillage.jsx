import ChristmasHouse from './ChristmasHouse'

function TownBuilding({ position, rotation = 0, color, accent, scale = 1, floors = 2 }) {
  return (
    <group
      position={position}
      rotation={[0, rotation, 0]}
      scale={scale}
    >
      <mesh position={[0, 1.25 * floors, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 2.5 * floors, 2.8]} />
        <meshStandardMaterial color={color} roughness={0.86} metalness={0.03} />
      </mesh>
      {[-1.18, -0.58, 0, 0.58, 1.18].map((x) => (
        <mesh key={`seam-${x}`} position={[x, 1.25 * floors, 1.405]}>
          <boxGeometry args={[0.018, 2.5 * floors - 0.12, 0.012]} />
          <meshStandardMaterial color="#6d3037" roughness={0.9} />
        </mesh>
      ))}
      {Array.from({ length: floors }).map((_, floor) => (
        <group key={floor}>
          {[-0.95, 0.95].map((x) => (
            <mesh key={x} position={[x, 1.05 + floor * 2.15, 1.43]}>
              <boxGeometry args={[0.72, 0.78, 0.08]} />
              <meshStandardMaterial color="#ffe9a5" emissive="#ffbd58" emissiveIntensity={2.1} roughness={0.18} metalness={0.08} />
            </mesh>
          ))}
          <mesh position={[0, 1.05 + floor * 2.15, 1.46]}>
            <boxGeometry args={[0.12, 1.05, 0.03]} />
            <meshStandardMaterial color="#4d352c" roughness={0.78} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 2.5 * floors + 0.18, 0]} castShadow>
        <boxGeometry args={[3.8, 0.18, 3.25]} />
        <meshStandardMaterial color="#edf5f7" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.95, 1.43]} castShadow>
        <boxGeometry args={[0.82, 1.7, 0.12]} />
        <meshStandardMaterial color="#4f3429" roughness={0.55} />
      </mesh>
      <mesh position={[0, 2.5 * floors + 0.52, -0.8]} castShadow>
        <boxGeometry args={[0.42, 1.15, 0.42]} />
        <meshStandardMaterial color="#755044" />
      </mesh>
      <mesh position={[0, 0.12, 1.55]}>
        <boxGeometry args={[3.45, 0.24, 0.55]} />
        <meshStandardMaterial color={accent} roughness={0.48} />
      </mesh>
    </group>
  )
}

function PlazaLamp({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={0.72}>
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.09, 2.4, 8]} />
        <meshStandardMaterial color="#263744" metalness={0.72} roughness={0.25} />
      </mesh>
      <mesh position={[0, 2.38, 0]} castShadow>
        <boxGeometry args={[0.48, 0.58, 0.48]} />
        <meshStandardMaterial color="#ffe1a1" emissive="#ffc45c" emissiveIntensity={2.2} />
      </mesh>
      <mesh position={[0, 2.72, 0]}>
        <coneGeometry args={[0.38, 0.28, 4]} />
        <meshStandardMaterial color="#263744" metalness={0.65} />
      </mesh>
      <pointLight position={[0, 2.38, 0]} color="#ffbe68" intensity={7} distance={7} decay={2} />
    </group>
  )
}

function MarketStall({ position, rotation = 0, color = '#a82e35', accent = '#f3dda9' }) {
  return (
    <group
      position={position}
      rotation={[0, rotation, 0]}
      scale={0.82}
    >
      <mesh position={[0, 1.08, 0]} castShadow>
        <boxGeometry args={[2.7, 0.14, 1.55]} />
        <meshStandardMaterial color="#74412d" roughness={0.58} />
      </mesh>
      {[-1.08, 1.08].map((x) => (
        <group key={x}>
          {[-0.58, 0.58].map((z) => (
            <mesh key={z} position={[x, 1.82, z]} castShadow>
              <cylinderGeometry args={[0.055, 0.08, 3.45, 8]} />
              <meshStandardMaterial color="#5b3b2a" roughness={0.62} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0, 3.65, 0]} castShadow>
        <boxGeometry args={[3.15, 0.12, 1.95]} />
        <meshStandardMaterial color={accent} roughness={0.52} />
      </mesh>
      {[-1.02, -0.34, 0.34, 1.02].map((x) => (
        <mesh key={x} position={[x, 3.65, 0]} castShadow>
          <boxGeometry args={[0.48, 0.14, 2]} />
          <meshStandardMaterial color={color} roughness={0.48} />
        </mesh>
      ))}
      <mesh position={[0, 2.62, 0.92]} castShadow>
        <boxGeometry args={[2.05, 0.42, 0.09]} />
        <meshStandardMaterial color={accent} roughness={0.5} />
      </mesh>
      {[-0.68, 0.68].map((x) => (
        <mesh key={`sign-${x}`} position={[x, 2.62, 0.98]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#fff5cb" emissive="#ffd98a" emissiveIntensity={1} />
        </mesh>
      ))}
      {[-0.82, -0.28, 0.28, 0.82].map((x, i) => (
        <group key={i} position={[x, 1.28, 0.72]} scale={0.35}>
          <mesh castShadow>
            <boxGeometry args={[1, 0.85, 0.9]} />
            <meshStandardMaterial color={[ '#b72d35', '#d7b84b', '#34745f', '#b75b42'][i]} roughness={0.48} />
          </mesh>
          <mesh position={[0, 0.45, 0]}><boxGeometry args={[1.08, 0.08, 0.96]} /><meshStandardMaterial color="#f2dfb2" /></mesh>
          <mesh position={[0, 0, 0.47]}><boxGeometry args={[0.14, 0.88, 0.04]} /><meshStandardMaterial color="#f2dfb2" /></mesh>
        </group>
      ))}
      <mesh position={[0, 2.62, 1.03]}>
        <boxGeometry args={[0.9, 0.05, 0.02]} />
        <meshStandardMaterial color="#7b4a32" />
      </mesh>
      <mesh position={[0, 1.42, -0.72]}>
        <boxGeometry args={[2.35, 0.12, 0.12]} />
        <meshStandardMaterial color="#c39a58" metalness={0.35} />
      </mesh>
    </group>
  )
}

export default function ChristmasVillage() {
  const houses = [
    { position: [-10.5, 0, 6.5], rotation: 0.72, color: '#a91f2b', accent: '#d2a65a', scale: 0.82, floors: 2 },
    { position: [-14.5, 0, -2], rotation: 0.18, color: '#8e2630', accent: '#e0bd73', scale: 0.78, floors: 3 },
    { position: [-9.5, 0, -10.5], rotation: 0.08, color: '#b62b34', accent: '#d7b84b', scale: 0.72, floors: 2 },
    { position: [10.5, 0, 6.5], rotation: -0.72, color: '#1e6a4c', accent: '#a91f2b', scale: 0.82, floors: 2 },
    { position: [14.5, 0, -2], rotation: -0.18, color: '#9f2832', accent: '#e0bd73', scale: 0.78, floors: 3 },
    { position: [9.5, 0, -10.5], rotation: -0.08, color: '#256b50', accent: '#d7b84b', scale: 0.72, floors: 2 },
  ]
  return (
    <group>
      {houses.map((building, i) => (
        i % 2 === 0
          ? <ChristmasHouse key={i} position={building.position} rotation={building.rotation} color={building.color} scale={building.scale} />
          : <TownBuilding key={i} {...building} />
      ))}

      <TownBuilding position={[-18, 0, 7]} rotation={0.82} color="#756fa3" accent="#b9a45c" scale={0.72} floors={3} />
      <TownBuilding position={[18, 0, 7]} rotation={-0.82} color="#a25558" accent="#668ba1" scale={0.72} floors={3} />
      <TownBuilding position={[-17, 0, -8]} rotation={0.32} color="#66878a" accent="#c0a15a" scale={0.68} floors={2} />
      <TownBuilding position={[17, 0, -8]} rotation={-0.32} color="#8a6655" accent="#687f62" scale={0.68} floors={2} />

      {[[-4.8, 0, 5.2], [4.8, 0, 5.2], [-5.2, 0, -5.2], [5.2, 0, -5.2], [-8.5, 0, 0], [8.5, 0, 0]].map((position, i) => (
        <PlazaLamp key={i} position={position} rotation={i * 0.8} />
      ))}

      {[
        [-3.5, 0.02, 0], [3.5, 0.02, 0],
        [0, 0.02, -3.5], [0, 0.02, 3.5],
      ].map((position, i) => (
        <mesh key={i} position={position} rotation={[0, i < 2 ? Math.PI / 2 : 0, 0]} receiveShadow>
          <boxGeometry args={[7.2, 0.035, 1.25]} />
          <meshStandardMaterial color="#b83d45" roughness={0.82} />
        </mesh>
      ))}

      <mesh position={[0, 0.035, 0]} receiveShadow>
        <cylinderGeometry args={[5.1, 5.1, 0.06, 48]} />
        <meshStandardMaterial color="#b32d38" roughness={0.82} />
      </mesh>

      {Array.from({ length: 13 }).map((_, row) =>
        Array.from({ length: 13 }).map((__, column) => {
          const x = (column - 6) * 1.22
          const z = (row - 6) * 1.22
          if (Math.sqrt(x * x + z * z) > 7.2) return null
          const alternate = (row + column) % 2
          return (
            <mesh key={`brick-${row}-${column}`} position={[x, 0.075, z]} receiveShadow>
              <boxGeometry args={[1.08, 0.055, 1.08]} />
              <meshStandardMaterial color={alternate ? '#9e2632' : '#d5c2a7'} roughness={0.88} />
            </mesh>
          )
        })
      )}

      <MarketStall position={[-6.2, 0, 3.5]} rotation={0.18} color="#b72d35" accent="#f1dfb5" />
      <MarketStall position={[6.2, 0, 3.5]} rotation={-0.18} color="#34745f" accent="#eacb8d" />
      <MarketStall position={[-7.2, 0, -3.8]} rotation={0.52} color="#c54d38" accent="#f1dfb5" />
      <MarketStall position={[7.2, 0, -3.8]} rotation={-0.52} color="#6d74a1" accent="#eacb8d" />
    </group>
  )
}
