import { motion, useReducedMotion } from 'motion/react'
import { Github, Linkedin } from 'lucide-react'
import Button from '../components/Button'
import { LINKS } from '../data/content'
const FACTS = [['Studying', 'B.E. in Artificial Intelligence & Data Science, SPPU'], ['Built', 'BITE and Roommate Sync'], ['Interested in', 'Practical AI and web applications']]
export default function Hero() {
  const r = useReducedMotion()
  const up = d => r ? {} : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: .8, delay: d, ease: [.22, 1, .36, 1] } }
  return (
    <section id="home" className="bg-graphite text-porcelain">
      <div className="wrap pb-16 pt-28 md:pt-32">
        <div className="grid gap-10 md:grid-cols-[16rem_1fr] md:items-center md:gap-14 lg:grid-cols-[19rem_1fr]">
          <motion.figure {...up(.1)} className="w-44 sm:w-52 md:w-full">
            <img src="/assets/nakul-profile.png" width="1195" height="1316" alt="Portrait of Nakul Chinchole in a cream corduroy jacket" className="aspect-[10/11] w-full rounded-md object-cover object-[50%_20%]" />
          </motion.figure>
          <div>
            <motion.p {...up(0)} className="label text-mint">AI &amp; Software Developer</motion.p>
            <motion.h1 {...up(.1)} className="mt-4 text-4xl sm:text-5xl lg:text-6xl">Nakul Chinchole</motion.h1>
            <motion.p {...up(.18)} className="mt-2 text-lg text-porcelain/80">Third-year engineering student · Artificial Intelligence &amp; Data Science</motion.p>
            <motion.p {...up(.26)} className="mt-6 max-w-2xl text-lg text-porcelain/75">I am an Artificial Intelligence and Data Science engineering student passionate about building practical software products, exploring intelligent technologies and solving real-world problems through technology. I enjoy transforming ideas into functional applications while continuously improving my engineering and problem-solving skills.</motion.p>
            <motion.div {...up(.34)} className="mt-8 flex flex-wrap gap-3"><Button dark primary to="projects">Explore Projects</Button><Button dark to="contact">Get In Touch</Button></motion.div>
            <motion.div {...up(.42)} className="mt-6 flex gap-6 text-sm text-porcelain/75">
              <a className="flex items-center gap-2 hover:text-porcelain" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} />LinkedIn</a>
              <a className="flex items-center gap-2 hover:text-porcelain" href={LINKS.github} target="_blank" rel="noopener noreferrer"><Github size={18} />GitHub</a></motion.div>
          </div>
        </div>
        <motion.dl {...up(.5)} className="mt-14 grid gap-x-8 border-t border-porcelain/15 pt-6 md:grid-cols-3">
          {FACTS.map(([k, v]) => <div key={k} className="py-2"><dt className="label text-mint">{k}</dt><dd className="mt-1 text-sm text-porcelain/85">{v}</dd></div>)}
        </motion.dl>
      </div>
    </section>)
}
