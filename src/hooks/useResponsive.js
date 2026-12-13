import { useEffect, useState } from 'react'

export default function useResponsive() {
  const [state, setState] = useState(() => ({
    isMobile: window.innerWidth < 768,
    isLowPower: navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4,
  }))

  useEffect(() => {
    const update = () => setState({
      isMobile: window.innerWidth < 768,
      isLowPower: navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4,
    })
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return state
}
