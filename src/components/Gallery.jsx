import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Expand } from 'lucide-react'
export function Frame({ s, onOpen, animate }) {
  return (
    <div data-frame className="overflow-hidden rounded-xl border border-slate/20 bg-white shadow-[0_30px_60px_-30px_rgba(21,28,34,.45)]">
      <div className="flex gap-1.5 bg-mint px-3 py-2.5">{[0, 1, 2].map(n => <i key={n} className="h-2.5 w-2.5 rounded-full bg-porcelain" />)}</div>
      <button onClick={() => onOpen(s)} aria-label={'Enlarge screenshot: ' + s.alt} className="group relative block w-full cursor-zoom-in bg-graphite">
        {animate ? <AnimatePresence mode="wait"><motion.img key={s.src} src={s.src} alt={s.alt} loading="lazy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .25 }} className="aspect-[2/1] w-full object-cover object-top" /></AnimatePresence>
          : <img src={s.src} alt={s.alt} loading="lazy" className="aspect-[2/1] w-full object-cover object-top" />}
        <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-porcelain text-teal transition group-hover:scale-110"><Expand size={16} /></span>
      </button>
    </div>)
}
export default function Gallery({ shots, onOpen }) {
  const [i, setI] = useState(0)
  return (
    <div><Frame s={shots[i]} onOpen={onOpen} animate />
      <div role="tablist" aria-label="Screenshots" className="mt-4 flex flex-wrap gap-2">
        {shots.map((x, n) => <button key={x.label} role="tab" aria-selected={n === i} onClick={() => setI(n)}
          className={'min-h-[40px] rounded-full border px-4 text-sm font-medium ' + (n === i ? 'border-teal bg-teal text-white' : 'border-slate/30 text-mute hover:border-teal')}>{x.label}</button>)}
      </div></div>)
}
