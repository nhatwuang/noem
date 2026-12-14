import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'

export default function ChristmasCard({ open, onClose, content }) {
  const card = content || {
    kicker: 'A little Christmas magic',
    title: 'Merry Christmas',
    message: 'Chúc bạn có một mùa Giáng Sinh thật ấm áp, hạnh phúc và ngập tràn những điều tốt đẹp. Mong rằng mọi điều ước của bạn đều trở thành hiện thực. Hãy luôn mỉm cười và thật vui vẻ nhé!',
  }
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="card-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.article
            className={`christmas-card${card.image ? ' christmas-card-personal' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="christmas-card-title"
            initial={{ opacity: 0, scale: 0.82, y: 30, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 20 }}
            transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            onClick={(event) => event.stopPropagation()}
          >
            <Sparkles className="card-sparkle card-sparkle-a" />
            <Heart className="card-heart card-heart-a" fill="currentColor" />
            <div className="card-border">
              {card.image && <img className="personal-card-photo" src={card.image} alt={card.imageAlt || `Ảnh của ${card.title}`} />}
              <p className="card-kicker">{card.kicker}</p>
              <h2 id="christmas-card-title">{card.title} <span aria-hidden="true">❤️</span></h2>
              <p className="card-message">
                {card.message}
              </p>
              <div className="card-divider">❄</div>
              <button className="close-card" type="button" onClick={onClose}>
                Đóng thiệp <Heart size={16} fill="currentColor" />
              </button>
            </div>
            <Heart className="card-heart card-heart-b" fill="currentColor" />
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
