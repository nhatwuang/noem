import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Sparkles, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function WishModal({ open, onClose, onSubmit }) {
  const [wish, setWish] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 120)
  }, [open])

  const submit = (event) => {
    event.preventDefault()
    const value = wish.trim()
    if (!value) return
    onSubmit(value)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="card-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.form
            className="wish-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wish-title"
            initial={{ opacity: 0, scale: 0.88, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 18 }}
            transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            onClick={(event) => event.stopPropagation()}
            onSubmit={submit}
          >
            <button className="modal-close" type="button" aria-label="Đóng" onClick={onClose}><X size={18} /></button>
            <div className="wish-icon"><Sparkles size={28} /><Heart size={16} fill="currentColor" /></div>
            <p className="card-kicker">Viết điều ước của bạn</p>
            <h2 id="wish-title">Gửi lên cây thông</h2>
            <textarea
              ref={inputRef}
              value={wish}
              onChange={(event) => setWish(event.target.value.slice(0, 180))}
              placeholder="Tôi ước..."
              rows={4}
              maxLength={180}
              aria-label="Điều ước"
            />
            <div className="wish-footer">
              <span>{wish.length}/180</span>
              <button className="close-card" type="submit" disabled={!wish.trim()}>
                Gửi điều ước <Heart size={16} fill="currentColor" />
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
