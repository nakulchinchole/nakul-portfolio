import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { NAV } from '../data/content'
import { scrollToId } from '../lib/scroll'
export default function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  useEffect(() => { const k = e => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  const click = id => e => { e.preventDefault(); setOpen(false); scrollToId(id) }
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-porcelain/10 bg-graphite/90 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#home" onClick={click('home')} className="font-serif text-2xl text-porcelain">Nakul<span className="text-mint">.</span></a>
        <nav aria-label="Primary" className="hidden gap-8 md:flex">
          {NAV.map(([id, l]) => (
            <a key={id} href={'#' + id} onClick={click(id)} aria-current={active === id ? 'true' : undefined}
               className={'relative py-1 text-sm font-medium transition-colors hover:text-porcelain ' + (active === id ? 'text-porcelain' : 'text-porcelain/65')}>
              {l}{active === id && <motion.span layoutId="ul" className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-mint" />}
            </a>))}
        </nav>
        <button className="md:hidden text-porcelain p-2" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>{open && (
        <motion.nav aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
          className="md:hidden border-t border-porcelain/10 bg-graphite px-5 py-3">
          {NAV.map(([id, l]) => <a key={id} href={'#' + id} onClick={click(id)} className={'block py-3 text-lg ' + (active === id ? 'text-porcelain font-medium' : 'text-porcelain/65')}>{l}</a>)}
        </motion.nav>)}</AnimatePresence>
    </header>
  )
}
