import SectionHead from '../components/SectionHead'
export default function Education() {
  return (
    <section id="education" className="sec bg-mist">
      <div className="wrap">
        <SectionHead no="04" label="Education" title="Where I’m studying." />
        <div data-line className="mt-12 h-px w-full bg-teal" />
        <div data-reveal className="grid gap-6 pt-10 md:grid-cols-[1fr_2fr] md:gap-16">
          <p className="font-serif text-4xl italic text-teal md:text-5xl">2024 — Present</p>
          <div><h3 className="text-3xl text-graphite md:text-4xl">Bachelor of Engineering — Artificial Intelligence and Data Science</h3>
            <p className="mt-4 text-lg text-mute">S. B. Patil College of Engineering, Indapur<br />Savitribai Phule Pune University</p>
            <p className="mt-4 text-mute">Currently in the third year.</p></div>
        </div>
      </div>
    </section>)
}
