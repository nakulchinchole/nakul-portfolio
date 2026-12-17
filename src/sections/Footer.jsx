import { LINKS } from '../data/content'
export default function Footer() {
  return (
    <footer className="bg-graphite py-10 text-porcelain/70"><div className="wrap flex flex-col gap-4 border-t border-porcelain/10 pt-8 text-sm md:flex-row md:items-center md:justify-between">
      <p className="font-serif text-2xl text-porcelain">Nakul<span className="text-mint">.</span></p>
      <p>AI &amp; Software Developer</p>
      <p className="flex gap-5"><a className="hover:text-porcelain" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a className="hover:text-porcelain" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a><span>© 2026</span></p>
    </div></footer>)
}
