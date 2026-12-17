import { useEffect } from 'react'
import { motion } from 'motion/react'
import { X } from 'lucide-react'
export default function Lightbox({ item, onClose }) {
  useEffect(() => { const k = e => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [onClose])
  return (
    <motion.div role="dialog" aria-modal="true" aria-label={item.alt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose} className="fixed inset-0 z-50 grid place-items-center bg-graphite/90 p-4 md:p-8">
      <button autoFocus aria-label="Close preview" onClick={onClose} className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-porcelain text-teal"><X /></button>
      <img src={item.src} alt={item.alt} onClick={e => e.stopPropagation()} className="max-h-[88vh] rounded-lg object-contain" />
    </motion.div>)
}
