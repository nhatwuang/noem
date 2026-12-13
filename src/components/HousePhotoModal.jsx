import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import heroImage from '../assets/hero.png'

export default function HousePhotoModal({ open, onClose, building }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="card-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.article
            className="house-photo-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="house-photo-title"
            initial={{ opacity: 0, scale: 0.86, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 15 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button className="modal-close" type="button" aria-label="Đóng" onClick={onClose}><X size={18} /></button>
            <div className="house-photo-art">
              <img src={heroImage} alt="Ảnh không gian Giáng Sinh" />
              <div className="photo-snow" />
            </div>
            <p className="card-kicker">Khoảnh khắc Giáng Sinh</p>
            <h2 id="house-photo-title">{building?.title || 'Ngôi nhà tuyết'}</h2>
            <p>{building?.message || 'Một góc phố ấm áp trong đêm tuyết.'}</p>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
