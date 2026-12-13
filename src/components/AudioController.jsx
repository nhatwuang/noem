import { useEffect, useRef } from 'react'

export default function AudioController({ muted, volume }) {
  const contextRef = useRef(null)
  const gainRef = useRef(null)
  const audioRef = useRef(null)
  const mutedRef = useRef(muted)
  const volumeRef = useRef(volume)

  useEffect(() => {
    mutedRef.current = muted
    volumeRef.current = volume
  }, [muted, volume])

  useEffect(() => {
    const createAudio = () => {
      if (!audioRef.current) {
        const audio = new Audio(`${import.meta.env.BASE_URL}last-christmas.mp3`)
        audio.loop = true
        audio.preload = 'auto'
        audio.volume = mutedRef.current ? 0 : volumeRef.current * 0.7
        audioRef.current = audio
      }
      audioRef.current.play().catch(() => {})
    }
    window.addEventListener('pointerdown', createAudio, { once: true })
    return () => {
      window.removeEventListener('pointerdown', createAudio)
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
        audioRef.current = null
      }
      if (contextRef.current?.state !== 'closed') contextRef.current?.close()
      contextRef.current = null
      gainRef.current = null
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = muted ? 0 : volume * 0.7
  }, [muted, volume])

  return null
}
