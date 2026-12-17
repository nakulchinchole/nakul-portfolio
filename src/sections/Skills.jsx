import { SKILLS } from '../data/content'
import SectionHead from '../components/SectionHead'
export default function Skills() {
  return (
    <section id="skills" className="sec bg-graphite text-porcelain">
      <div className="wrap">
        <SectionHead dark no="03" label="Technical skills" title="What I work with." />
        <div className="mt-12">
          {SKILLS.map(([h, xs], n) => (
            <div key={h} data-reveal className="grid gap-3 border-t border-porcelain/20 py-7 last:border-b md:grid-cols-[19rem_1fr] md:gap-10">
              <h3 className="text-2xl md:text-3xl"><span className="mr-3 text-xl italic text-mint">0{n + 1}</span>{h}</h3>
              <p className="font-serif text-2xl leading-snug text-porcelain/90 md:text-3xl">{xs.map((x, i) => <span key={x}>{x}{i < xs.length - 1 && <span className="mx-2 text-mint" aria-hidden="true">/</span>}</span>)}</p>
            </div>))}
        </div>
      </div>
    </section>)
}
