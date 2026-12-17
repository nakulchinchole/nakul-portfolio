import { PROJECTS } from '../data/content'
import Gallery, { Frame } from '../components/Gallery'
import Button from '../components/Button'
import SectionHead from '../components/SectionHead'
import { ArrowUpRight } from 'lucide-react'
const Block = ({ h, children }) => <div><h4 className="label text-teal">{h}</h4><p className="mt-2 text-mute">{children}</p></div>
const Features = ({ p }) => <div><h4 className="label text-teal">Key features</h4><ul className="mt-3 space-y-1.5 text-mute">{p.features.map(f => <li key={f} className="flex gap-2"><span className="text-teal">—</span>{f}</li>)}</ul></div>
const Tech = ({ p }) => <div><h4 className="label text-teal">Technologies</h4><ul className="mt-3 flex flex-wrap gap-2">{p.tech.map(t => <li key={t} className="rounded-full border border-slate/30 px-3 py-1 text-sm text-graphite">{t}</li>)}</ul></div>
const Cta = ({ p }) => p.links.map(l => <Button key={l.t} href={l.h} primary>{l.t}<ArrowUpRight size={16} /></Button>)
export default function Projects({ open }) {
  const [bite, rm] = PROJECTS
  return (
    <>
      <section id="projects" className="sec bg-teal text-porcelain"><div className="wrap grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7"><SectionHead dark no="02" label="Selected projects" title="Two projects, built end to end." /></div>
        <p data-reveal className="text-lg text-porcelain/85 md:col-span-5">A food ordering platform for customers, delivery partners and administrators, and a roommate platform that matches people by lifestyle.</p></div></section>
      <section className="sec bg-porcelain"><div className="wrap">
          <article className="space-y-12">
            <div data-reveal className="grid gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7"><span className="font-serif text-xl italic text-teal">{bite.no}</span>
                <h3 className="text-6xl text-graphite md:text-8xl">{bite.name}</h3><p className="mt-1 font-medium">{bite.sub}</p></div>
              <p className="text-lg text-mute md:col-span-5">{bite.overview}</p>
            </div>
            <Gallery shots={bite.shots} onOpen={open} />
            <div data-reveal className="grid gap-10 border-t border-slate/20 pt-10 md:grid-cols-3">
              <div className="space-y-6"><Block h="Problem">{bite.problem}</Block><Block h="Solution">{bite.solution}</Block></div>
              <Features p={bite} />
              <div className="space-y-6"><Tech p={bite} /><Block h="My contribution">{bite.contribution}</Block><div><Cta p={bite} /></div></div>
            </div>
          </article>
        </div>
      </section>
      <section className="sec bg-mist">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div data-reveal className="space-y-8 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <div><span className="font-serif text-xl italic text-teal">{rm.no}</span>
              <h3 className="text-5xl text-graphite md:text-6xl">{rm.name}</h3><p className="mt-1 font-medium">{rm.sub}</p>
              <p className="mt-4 text-lg text-slate">{rm.overview}</p></div>
            <Block h="Problem">{rm.problem}</Block><Block h="Solution">{rm.solution}</Block>
            <Features p={rm} /><Tech p={rm} /><Block h="My contribution">{rm.contribution}</Block><div><Cta p={rm} /></div>
          </div>
          <div className="space-y-8 lg:col-span-7 lg:pt-10">
            <Frame s={rm.shots[0]} onOpen={open} />
            <div className="lg:ml-16 lg:-mt-6"><Frame s={rm.shots[1]} onOpen={open} /></div>
          </div>
        </div>
      </section>
    </>)
}
