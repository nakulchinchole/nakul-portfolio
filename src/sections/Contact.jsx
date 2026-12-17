import { useState } from 'react'
import { Github, Linkedin } from 'lucide-react'
import { LINKS } from '../data/content'
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT
const Field = ({ n, l, type = 'text', area, err }) => {
  const c = 'w-full rounded-lg border bg-porcelain px-3.5 py-3 ' + (err ? 'border-red-800' : 'border-slate/30')
  return (
    <div><label htmlFor={n} className="text-sm font-semibold">{l}</label>
      {area ? <textarea id={n} name={n} rows="5" className={c} aria-invalid={!!err} aria-describedby={n + '-e'} /> : <input id={n} name={n} type={type} className={c} aria-invalid={!!err} aria-describedby={n + '-e'} />}
      <small id={n + '-e'} role="alert" className="block min-h-[1.2rem] text-red-800">{err}</small></div>)
}
export default function Contact() {
  const [st, setSt] = useState({ s: 'idle', m: '' }); const [err, setErr] = useState({})
  async function submit(e) {
    e.preventDefault()
    const f = e.currentTarget; const d = Object.fromEntries(new FormData(f)); const er = {}
    if (d.name.trim().length < 2) er.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) er.email = 'Enter a valid email address.'
    if (d.subject.trim().length < 3) er.subject = 'Please add a subject.'
    if (d.message.trim().length < 10) er.message = 'Message should be at least 10 characters.'
    setErr(er); if (Object.keys(er).length) return
    if (!ENDPOINT) return setSt({ s: 'error', m: 'This form is not connected yet, so your message was not sent. Please reach out on LinkedIn instead.' })
    setSt({ s: 'sending', m: '' })
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
      if (!r.ok) throw new Error()
      f.reset(); setSt({ s: 'ok', m: 'Thank you. Your message was delivered.' })
    } catch { setSt({ s: 'error', m: 'Your message could not be sent. Please try again or contact me on LinkedIn.' }) }
  }
  return (
    <section id="contact" className="sec bg-mist"><div className="wrap grid gap-12 md:grid-cols-2 md:gap-20">
      <div data-reveal><p className="label text-teal">05 · Contact</p><h2 className="h2 max-w-lg text-graphite">Let’s build something useful together.</h2>
        <p className="mt-5 max-w-md text-lg text-mute">Whether it’s a project idea, an open-source collaboration or a chance to learn from your team, I’d like to hear from you.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn border-teal text-teal hover:bg-teal/10" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} />LinkedIn</a>
          <a className="btn border-teal text-teal hover:bg-teal/10" href={LINKS.github} target="_blank" rel="noopener noreferrer"><Github size={18} />GitHub</a></div></div>
      <form data-reveal onSubmit={submit} noValidate className="space-y-1 rounded-xl border border-slate/15 bg-porcelain text-slate p-6 shadow-[0_24px_50px_-35px_rgba(21,28,34,.3)] md:p-8">
        <Field n="name" l="Name" err={err.name} /><Field n="email" l="Email" type="email" err={err.email} /><Field n="subject" l="Subject" err={err.subject} /><Field n="message" l="Message" area err={err.message} />
        <button disabled={st.s === 'sending'} className="btn border-teal bg-teal text-white disabled:opacity-60">{st.s === 'sending' ? 'Sending…' : 'Send message'}</button>
        <p role="status" aria-live="polite" className={'pt-2 text-sm ' + (st.s === 'ok' ? 'text-teal' : 'text-red-800')}>{st.m}</p>
      </form>
    </div></section>)
}
