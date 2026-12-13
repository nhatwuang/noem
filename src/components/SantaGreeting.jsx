import { AnimatePresence, motion } from 'framer-motion'

export default function SantaGreeting({ greeting }) {
  return (
    <AnimatePresence>
      {greeting && (
        <motion.div
          className="santa-greeting"
          initial={{ opacity: 0, x: 120, y: 20, scale: 0.88 }}
          animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          exit={{ opacity: 0, x: 80, y: 10, scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 160, damping: 16 }}
        >
          <motion.div className="santa-avatar" animate={{ y: [0, -5, 0] }} transition={{ repeat: 2, duration: 0.7 }}>
            🎅
          </motion.div>
          <div>
            <strong>Ho! Ho! Ho!</strong>
            <span>{greeting}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
