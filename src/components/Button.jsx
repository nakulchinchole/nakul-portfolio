import { motion } from 'motion/react'
import { scrollToId } from '../lib/scroll'
export const btnCls = (dark, primary) => 'btn ' + (dark ? (primary ? 'border-mint bg-mint text-graphite hover:bg-porcelain' : 'border-mint/50 text-porcelain hover:bg-porcelain/10') : (primary ? 'border-teal bg-teal text-white hover:bg-graphite' : 'border-teal text-teal hover:bg-teal/10'))
export default function Button({ to, href, primary, dark, children, ...rest }) {
  const props = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : { href: '#' + to, onClick: e => { e.preventDefault(); scrollToId(to) } }
  return <motion.a whileHover={{ y: -2 }} whileTap={{ scale: .97 }} className={btnCls(dark, primary)} {...props} {...rest}>{children}</motion.a>
}
