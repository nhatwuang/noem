import { Gift, Volume2, VolumeX, Maximize, RotateCcw } from 'lucide-react'

export default function ControlPanel({ muted, volume, onMute, onVolume, onReset, onCard, onFullscreen }) {
  return (
    <div className="controls">
      <button type="button" className="round-control" aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'} title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'} onClick={onMute}>
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
      <input
        className="volume"
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={volume}
        onChange={(event) => onVolume(Number(event.target.value))}
        aria-label="Âm lượng"
      />
      <button type="button" className="round-control" aria-label="Đặt lại camera" title="Đặt lại camera" onClick={onReset}>
        <RotateCcw size={18} />
      </button>
      <button type="button" className="round-control" aria-label="Toàn màn hình" title="Toàn màn hình" onClick={onFullscreen}>
        <Maximize size={18} />
      </button>
      <button type="button" className="card-button" aria-label="Mở thiệp" title="Mở thiệp" onClick={onCard}>
        <Gift size={18} />
      </button>
    </div>
  )
}
