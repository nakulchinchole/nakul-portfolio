import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { CERTIFICATES } from '../data/certificates'
import { btnCls } from '../components/Button'
import SectionHead from '../components/SectionHead'
export default function Recognition({ open }) {
  return (
    <section id="recognition" className="sec bg-graphite text-porcelain">
      <div className="wrap">
        <SectionHead dark no="05" label="Recognition" title="Certificates & contributions." />
        <ul className="mt-12">
          {CERTIFICATES.map(c => (
            <li key={c.id} data-reveal className="grid items-center gap-5 border-t border-porcelain/20 py-8 last:border-b md:grid-cols-[11rem_1fr_auto] md:gap-10">
              <p className="label text-mint">{c.category}</p>
              <div><h3 className="text-2xl md:text-3xl">{c.title}</h3>
                <p className="mt-1 text-sm font-medium text-mint">{c.issuer}{c.year ? ' · ' + c.year : ''}</p>
                <p className="mt-2 max-w-2xl text-porcelain/75">{c.description}</p></div>
              {c.credentialUrl
                ? <motion.a whileHover={{ y: -2 }} className={btnCls(true, true)} href={c.credentialUrl} target="_blank" rel="noopener noreferrer">View credential <ArrowUpRight size={16} /></motion.a>
                : <motion.button whileHover={{ y: -2 }} className={btnCls(true, true)} onClick={() => open({ src: c.image, alt: c.title + ' awarded to Nakul Chinchole by ' + c.issuer })}>View credential <ArrowUpRight size={16} /></motion.button>}
            </li>))}
        </ul>
      </div>
    </section>)
}
