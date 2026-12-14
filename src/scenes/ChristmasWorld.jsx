import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'
import Sky from './Sky'
import SnowGround from './SnowGround'
import SnowParticles from './SnowParticles'
import ChristmasTree from './ChristmasTree'
import ChristmasVillage from './ChristmasVillage'
import SantaSleigh, { FallingPhotos } from './SantaSleigh'
import Decorations from './Decorations'
import Pedestrians from './Pedestrians'
import WishStar from './WishStar'

export default function ChristmasWorld({ resetKey, onInteract, onGift, onWish, wishStar, onWishStarComplete, isMobile = false, isLowPower = false }) {
  const controls = useRef()
  const sleigh = useRef()
  const qualityScale = isMobile || isLowPower ? 0.75 : 1
  const shadowSize = isMobile || isLowPower ? 1024 : 2048
  const snowCount = isMobile || isLowPower ? 450 : 900
  return (
    <Canvas
      key={resetKey}
      shadows
      dpr={isMobile || isLowPower ? [1, 1.25] : [1, 2]}
      camera={{ position: isMobile ? [24, 18, 31] : [19, 16, 24], fov: isMobile ? 44 : 38, near: 0.1, far: 150 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false }}
      onCreated={({ gl }) => {
        gl.setClearColor('#15101f')
        gl.outputColorSpace = THREE.SRGBColorSpace
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.12
      }}
    >
      <fog attach="fog" args={['#21111c', 32, 82]} />
      <ambientLight intensity={0.88} color="#d6a0a8" />
      <hemisphereLight intensity={1.05} color="#fff1dc" groundColor="#3a1a22" />
      <directionalLight position={[12, 24, 10]} intensity={2.8} color="#fff1cf" castShadow={!isLowPower} shadow-mapSize={[shadowSize, shadowSize]} shadow-camera-left={-25} shadow-camera-right={25} shadow-camera-top={25} shadow-camera-bottom={-25} shadow-bias={-0.00015} shadow-normalBias={0.015} />
      <Suspense fallback={null}>
        <Sky />
        <SnowGround />
        <ChristmasVillage />
        <ChristmasTree onInteract={onInteract} onGift={onGift} onWish={onWish} />
        <Decorations onInteract={onInteract} onGift={onGift} />
        <SantaSleigh groupRef={sleigh} />
        <FallingPhotos sleighRef={sleigh} onGift={onGift} />
        <WishStar wish={wishStar} onComplete={onWishStarComplete} />
        <Pedestrians />
        <SnowParticles count={Math.round(snowCount * qualityScale)} />
      </Suspense>
      <OrbitControls
        ref={controls}
        makeDefault
        target={[0, 3.5, 0]}
        enableDamping
        dampingFactor={0.05}
        minDistance={20}
        maxDistance={42}
        minPolarAngle={Math.PI * 0.18}
        maxPolarAngle={Math.PI * 0.48}
        autoRotate
        autoRotateSpeed={0.18}
      />
    </Canvas>
  )
}
