import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import ChristmasWorld from './scenes/ChristmasWorld'
import LoadingScreen from './components/LoadingScreen'
import ControlPanel from './components/ControlPanel'
import ChristmasCard from './components/ChristmasCard'
import WishModal from './components/WishModal'
import AudioController from './components/AudioController'
import useResponsive from './hooks/useResponsive'
import './App.css'

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')))
  } catch {
    return false
  }
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(12)
  const [cardOpen, setCardOpen] = useState(false)
  const [giftCard, setGiftCard] = useState(null)
  const [wishOpen, setWishOpen] = useState(false)
  const [wishStar, setWishStar] = useState(null)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(0.45)
  const [resetKey, setResetKey] = useState(0)
  const [toast, setToast] = useState('')
  const { isMobile, isLowPower } = useResponsive()
  const webglSupported = useMemo(() => supportsWebGL(), [])

  useEffect(() => {
    let value = 12
    const timer = setInterval(() => {
      value = Math.min(100, value + 11 + Math.random() * 12)
      setProgress(value)
      if (value >= 100) clearInterval(timer)
    }, 180)
    const done = setTimeout(() => setLoading(false), 1900)
    return () => { clearInterval(timer); clearTimeout(done) }
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2200)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const closeCard = (event) => {
      if (event.key === 'Escape') {
        setCardOpen(false)
        setGiftCard(null)
        setWishOpen(false)
      }
    }
    window.addEventListener('keydown', closeCard)
    return () => window.removeEventListener('keydown', closeCard)
  }, [])

  const resetCamera = () => setResetKey((key) => key + 1)
  const openGift = (gift) => setGiftCard(gift)
  const submitWish = (wish) => {
    setWishOpen(false)
    setToast('Điều ước của bạn đang bay lên trời!')
    setWishStar({ text: wish })
  }

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen()
      else await document.exitFullscreen()
    } catch {
      setToast('Toàn màn hình không khả dụng')
    }
  }

  return (
    <main className="experience">
      <AnimatePresence>{loading && <LoadingScreen progress={progress} />}</AnimatePresence>

      {webglSupported ? (
        <div className="world">
          <ChristmasWorld
            resetKey={resetKey}
            onInteract={setToast}
            onGift={openGift}
            onWish={() => setWishOpen(true)}
            wishStar={wishStar}
            onWishStarComplete={() => setWishStar(null)}
            isMobile={isMobile}
            isLowPower={isLowPower}
          />
        </div>
      ) : (
        <div className="webgl-fallback">
          <h1>Christmas Wonderland</h1>
          <p>Thiết bị của bạn chưa hỗ trợ WebGL. Vui lòng bật phần cứng đồ họa hoặc sử dụng trình duyệt hiện đại.</p>
        </div>
      )}

      <div className="vignette" />
      <header className="brand">
        <div className="brand-mark">❄</div>
        <div>
          <strong>Christmas</strong>
          <span>Wonderland</span>
        </div>
      </header>

      <div className="welcome">
        <span>Welcome to</span>
        <strong>A Winter Dream</strong>
      </div>

      <div className="merry-christmas" aria-label="Merry Christmas">
        <span>Merry</span>
        <strong>Christmas</strong>
      </div>

      <ControlPanel
        muted={muted}
        volume={volume}
        onMute={() => setMuted((value) => !value)}
        onVolume={setVolume}
        onReset={resetCamera}
        onCard={() => setCardOpen(true)}
        onFullscreen={toggleFullscreen}
      />

      <AnimatePresence>
        {toast && (
          <motion.div className="interaction-toast" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
            <Heart size={14} fill="currentColor" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <ChristmasCard open={cardOpen} onClose={() => setCardOpen(false)} />
      <ChristmasCard open={Boolean(giftCard)} onClose={() => setGiftCard(null)} content={giftCard} />
      <WishModal open={wishOpen} onClose={() => setWishOpen(false)} onSubmit={submitWish} />
      <AudioController muted={muted} volume={volume} />
    </main>
  )
}
