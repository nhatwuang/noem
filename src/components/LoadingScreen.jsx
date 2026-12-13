import { motion } from 'framer-motion'

export default function LoadingScreen({ progress }) {
  return (
    <motion.div className="loading-screen" exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
      <div className="loading-mark">❄</div>
      <h1>Christmas Wonderland</h1>
      <div className="loading-track"><motion.div animate={{ width: `${progress}%` }} /></div>
    </motion.div>
  )
}
