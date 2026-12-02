import { useEffect, useRef, useState, ReactNode } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX, Maximize, ArrowUp, Plus, Gauge, Smartphone, MessageSquare, Layers } from 'lucide-react'

/* small reveal used only by these components */
const Rv = ({ children, d = 0 }: { children: ReactNode; d?: number }) => {
  const rm = useReducedMotion()
  return <motion.div initial={rm ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .8, delay: d, ease: [.2, .7, .2, 1] }}>{children}</motion.div>
}

/* ---------- rotating words for the hero ---------- */
const WORDS = ['business websites', 'full-stack web apps', 'online stores', 'digital experiences']
export function Rotator() {
  const [i, setI] = useState(0), rm = useReducedMotion()
  useEffect(() => { if (rm) return; const t = setInterval(() => setI(v => (v + 1) % WORDS.length), 2400); return () => clearInterval(t) }, [rm])
  return <div className="rot" aria-live="off"><span className="mu">Currently crafting</span>
    <span className="rot-w"><AnimatePresence mode="wait"><motion.b key={i} className="ac" initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} transition={{ duration: .35 }}>{WORDS[i]}</motion.b></AnimatePresence></span></div>
}

/* ---------- brand film ---------- */
const CAPS: [number, number, string][] = [[0.3, 3, 'It starts with a spark.'], [3.2, 7.2, 'Interfaces, code and craft.']]
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
export function Film() {
  const sec = useRef<HTMLElement>(null), vid = useRef<HTMLVideoElement>(null), rm = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sec, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], [.8, 1]), radius = useTransform(scrollYProgress, [0, 1], [56, 20])
  const [playing, setPlaying] = useState(false), [muted, setMuted] = useState(true), [t, setT] = useState(0), [dur, setDur] = useState(10)

  useEffect(() => {
    const v = vid.current; if (!v) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !rm) v.play().catch(() => {}); else v.pause() }, { threshold: .4 })
    io.observe(v); return () => io.disconnect()
  }, [rm])
  const toggle = () => { const v = vid.current; if (!v) return; v.paused ? v.play().catch(() => {}) : v.pause() }
  const mute = () => { const v = vid.current; if (!v) return; v.muted = !v.muted; setMuted(v.muted); if (!v.muted && v.paused) v.play().catch(() => {}) }
  const full = () => { const v = vid.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null; if (!v) return; v.requestFullscreen ? v.requestFullscreen().catch(() => {}) : v.webkitEnterFullscreen?.() }
  const seek = (e: React.MouseEvent<HTMLDivElement>) => { const v = vid.current; if (!v) return; const b = e.currentTarget.getBoundingClientRect(); v.currentTime = Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) * (v.duration || 10) }
  const cap = CAPS.find(([a, b]) => t >= a && t < b)

  return <section id="film" className="film" ref={sec}>
    <div className="film-bg" aria-hidden><i /><i /><i /></div>
    <div className="w">
      <Rv><span className="tag">THE FILM</span><h2>Where ideas become<br /><span className="ac">experiences.</span></h2></Rv>
      <motion.div className="film-st" style={rm ? undefined : { scale, borderRadius: radius }}>
        <video ref={vid} src="/creavix-film.mp4" poster="/creavix-film-poster.jpg" muted loop playsInline preload="metadata" aria-label="CreavixWorld brand film"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={e => setT(e.currentTarget.currentTime)} onLoadedMetadata={e => setDur(e.currentTarget.duration || 10)} onClick={toggle} />
        <div className="film-sh" aria-hidden />
        <AnimatePresence mode="wait">{cap && <motion.p key={cap[2]} className="film-cap" initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .5 }}>{cap[2]}</motion.p>}</AnimatePresence>
        {!playing && <button className="film-pl" onClick={toggle} aria-label="Play film"><Play size={34} fill="currentColor" /></button>}
        <div className="film-ct">
          <button onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
          <span className="film-tm">{fmt(t)} / {fmt(dur)}</span>
          <div className="film-pg" onClick={seek} role="progressbar" aria-valuenow={Math.round(t / dur * 100)} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${t / dur * 100}%` }} /></div>
          <button onClick={mute} aria-label={muted ? 'Turn sound on' : 'Mute'}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
          <button onClick={full} aria-label="Fullscreen"><Maximize size={18} /></button>
        </div>
      </motion.div>
      <p className="film-hint">{muted ? 'Tap the speaker for sound.' : 'Sound on.'}</p>
    </div>
  </section>
}

/* ---------- why work with me (only facts already on the site) ---------- */
const WHY: [ReactNode, string, string][] = [
  [<MessageSquare size={22} />, 'You talk to the developer', 'No account managers. You message me, and I reply myself.'],
  [<Layers size={22} />, 'Built around your business', 'Every site starts with a conversation about what the business actually needs.'],
  [<Smartphone size={22} />, 'Responsive everywhere', 'Phones, tablets and desktops get the same care.'],
  [<Gauge size={22} />, 'Real, live work', 'A hotel, a temple, a financial company and more. Open any of them from the Work section.'],
]
export function WhyUs() {
  const mv = (e: React.MouseEvent<HTMLElement>) => { const b = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--x', e.clientX - b.left + 'px'); e.currentTarget.style.setProperty('--y', e.clientY - b.top + 'px') }
  return <section className="w why" id="why">
    <Rv><span className="tag">WHY CREAVIXWORLD</span><h2>Simple, direct,<br />done properly.</h2></Rv>
    <div className="why-g">{WHY.map(([ic, t, d], i) => <Rv key={t} d={i * .08}><article className="why-c" onMouseMove={mv}><span className="why-i">{ic}</span><h3>{t}</h3><p>{d}</p></article></Rv>)}</div>
  </section>
}

/* ---------- FAQ (no invented prices or timelines) ---------- */
const QA: [string, string][] = [
  ['How much does a website cost?', 'It depends on the pages and features you need. Tell me about your project through the contact form or WhatsApp, and I’ll give you a clear quote.'],
  ['How long does it take?', 'It depends on the size of the website. After you share your requirements, I confirm a realistic schedule with you before we begin.'],
  ['Can you redesign my existing website?', 'Yes. Website redesign is one of my services: I modernise the site without losing what already works.'],
  ['Which technologies do you use?', 'React, Next.js, JavaScript, Node.js, Express, MongoDB, PostgreSQL, Java, Spring Boot, Flutter, Tailwind CSS and Framer Motion.'],
  ['How do we get started?', 'Message me on WhatsApp or send the contact form. We talk through your goals, then move through Discover, Design, Develop, Launch and Evolve.'],
]
export function FAQ() {
  const [o, setO] = useState<number | null>(0)
  return <section id="faq" className="w faq">
    <Rv><span className="tag">FAQ</span><h2>Good questions.</h2></Rv>
    <div className="faq-l">{QA.map(([q, a], i) => <Rv key={q} d={i * .05}><div className={`faq-i ${o === i ? 'on' : ''}`}>
      <button onClick={() => setO(o === i ? null : i)} aria-expanded={o === i}><span>{q}</span><Plus size={20} /></button>
      <AnimatePresence initial={false}>{o === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .3 }}>{a}</motion.p>}</AnimatePresence></div></Rv>)}</div>
  </section>
}

/* ---------- back to top with progress ring ---------- */
export function BackToTop() {
  const [p, setP] = useState(0)
  useEffect(() => { const on = () => setP(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)); on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on) }, [])
  const C = 2 * Math.PI * 22
  return <AnimatePresence>{p > .06 && <motion.button className="btt" aria-label="Back to top" initial={{ opacity: 0, scale: .6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .6 }} onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>
    <svg viewBox="0 0 50 50" aria-hidden><circle cx="25" cy="25" r="22" className="bg" /><circle cx="25" cy="25" r="22" className="fg" strokeDasharray={C} strokeDashoffset={C * (1 - p)} /></svg><ArrowUp size={18} /></motion.button>}</AnimatePresence>
}
