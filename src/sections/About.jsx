import SectionHead from '../components/SectionHead'
const STEPS = [['Understand', 'Start with the problem and the people it affects before choosing tools.'], ['Build', 'Break the idea into pieces and get a working version running early.'], ['Improve', 'Test it, learn from what breaks and refine it with each iteration.']]
export default function About() {
  return (
    <section id="about" className="sec bg-mist">
      <div className="wrap grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4"><SectionHead no="01" label="About" title="Building useful things, one project at a time." /></div>
        <div className="md:col-span-8">
          <div data-reveal className="space-y-5 text-lg text-mute">
            <p className="font-serif text-2xl leading-snug text-graphite md:text-3xl">I like turning an idea into something people can actually use, and learning whatever it takes to get there.</p>
            <p>I’m a third-year Artificial Intelligence and Data Science student at S. B. Patil College of Engineering, Indapur, under Savitribai Phule Pune University. I’m drawn to intelligent systems and to software that solves everyday problems, which has taken me from a database-driven food ordering platform to a lifestyle-based roommate matching app.</p>
            <p>I enjoy problem-solving, learning new technologies and working with others, and I use AI tools and open-source participation to keep improving. My goal is to keep growing through real projects and build a career creating useful products in AI and software development.</p>
          </div>
          <ol data-reveal className="mt-10 grid gap-6 border-t border-slate/20 pt-8 sm:grid-cols-3">
            {STEPS.map(([h, t], n) => <li key={h}><span className="font-serif text-xl italic text-teal">0{n + 1}</span><h3 className="mt-1 text-2xl text-graphite">{h}</h3><p className="mt-1 text-sm text-mute">{t}</p></li>)}
          </ol>
        </div>
      </div>
    </section>)
}
