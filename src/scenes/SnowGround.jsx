import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

export default function SnowGround() {
  const bricks = useRef()
  const geometry = useMemo(() => {
    const geo = new THREE.CircleGeometry(34, 64)
    geo.rotateX(-Math.PI / 2)
    const position = geo.attributes.position
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i)
      const z = position.getZ(i)
      position.setY(i, Math.sin(x * 0.35) * 0.06 + Math.cos(z * 0.28) * 0.05)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  const brickCount = useMemo(() => {
    let count = 0
    for (let row = -24; row <= 24; row++) {
      for (let column = -24; column <= 24; column++) {
        const x = column * 1.25
        const z = row * 1.25
        if (x * x + z * z < 31 * 31) count++
      }
    }
    return count
  }, [])

  useLayoutEffect(() => {
    if (!bricks.current) return
    const matrix = new THREE.Matrix4()
    let index = 0
    for (let row = -24; row <= 24; row++) {
      for (let column = -24; column <= 24; column++) {
        const x = column * 1.25 + (row % 2 ? 0.625 : 0)
        const z = row * 1.25
        if (x * x + z * z >= 31 * 31) continue
        const wave = Math.sin(x * 0.22) * 0.018 + Math.cos(z * 0.19) * 0.012
        matrix.makeScale(1, 1, 1)
        matrix.setPosition(x, -0.04 + wave, z)
        bricks.current.setMatrixAt(index, matrix)
        bricks.current.setColorAt(index, new THREE.Color((row + column) % 2 ? '#c78e78' : '#ecd3ba'))
        index++
      }
    }
    bricks.current.instanceMatrix.needsUpdate = true
    if (bricks.current.instanceColor) bricks.current.instanceColor.needsUpdate = true
  }, [])

  return (
    <group>
      <mesh geometry={geometry} receiveShadow position={[0, -0.12, 0]}>
        <meshStandardMaterial color="#d9c9b8" roughness={0.88} metalness={0.01} />
      </mesh>
      <instancedMesh ref={bricks} args={[null, null, brickCount]} receiveShadow>
        <boxGeometry args={[1.18, 0.09, 1.18]} />
        <meshStandardMaterial roughness={0.88} emissive="#6a2a31" emissiveIntensity={0.12} vertexColors />
      </instancedMesh>
      {[
        [-25, 0.03, -10, 8],
        [25, 0.03, 10, 7],
        [-18, 0.03, 23, 6],
        [18, 0.03, -24, 7],
        [-28, 0.03, 18, 5],
        [27, 0.03, -15, 5],
      ].map(([x, y, z, size], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[-Math.PI / 2, 0, i * 0.7]} receiveShadow>
          <circleGeometry args={[size, 32]} />
          <meshStandardMaterial color="#edf5f7" roughness={0.86} />
        </mesh>
      ))}
    </group>
  )
}
