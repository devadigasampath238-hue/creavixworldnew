import { useEffect, useRef, useState, FormEvent, ReactNode } from 'react'
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Lenis from 'lenis'
import { useForm, ValidationError } from '@formspree/react'
import { siGithub, siInstagram, siWhatsapp, siReact, siNextdotjs, siJavascript, siTypescript, siNodedotjs, siExpress, siMongodb, siPostgresql, siMysql, siFirebase, siOpenjdk, siSpringboot, siPython, siCplusplus, siC, siDart, siFlutter, siKotlin, siDjango, siFlask, siFastapi, siDocker, siKubernetes, siGit, siGitlab, siVercel, siNetlify, siRender, siAmazonwebservices, siGooglecloud, siHtml5, siCss3, siTailwindcss, siSass, siFramer, siVite, siFigma, siPostman, siJenkins, siJupyter, siOpencv, siTensorflow, siPytorch } from 'simple-icons'
import { Volume2, VolumeX, Menu, X, Send, MessageCircle, Play, Pause, Maximize, ArrowUp, Plus, Gauge, Smartphone, MessageSquare, Layers, Utensils, Landmark, GraduationCap, Stethoscope, ShoppingBag, Building2, BedDouble, Clapperboard, Check, ArrowRight, MapPin, Rocket } from 'lucide-react'
import coastRoad from './assets/coastal/road.jpg'
import coastBeach from './assets/coastal/beach.jpg'

/* ---------- sound (Web Audio, synthesized, off by default) ---------- */
let ctx: AudioContext | null = null
let soundOn = false
try { soundOn = localStorage.getItem('cw-sound') === '1' } catch {}
const tone = (f: number, d = 0.09, v = 0.025) => {
  if (!soundOn) return
  ctx ??= new AudioContext()
  const o = ctx.createOscillator(), g = ctx.createGain()
  o.frequency.value = f; g.gain.setValueAtTime(v, ctx.currentTime)
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + d)
  o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + d)
}
const hover = () => tone(660, 0.05, 0.012), click = () => tone(440, 0.1), whoosh = () => tone(220, 0.25, 0.02)

/* ---------- data ---------- */
const NAV = ['home', 'work', 'services', 'about', 'reviews', 'faq', 'contact']
type P = { shot?: string; s: string; n: string; cat: string; url: string; d: string; k: string; cta: string; big?: boolean; pts?: string[] }
const PROJECTS: P[] = [
  { s: 'trust', n: 'Trust Credit Solutions', cat: 'Financial Services Website', url: 'https://trustcreditsolutions.in/', k: 'fin', big: true, cta: 'EXPLORE LIVE WEBSITE ↗',
    d: 'A professional financial services website designed to present business information, financial services, and customer inquiry functionality.',
    pts: ['Service and business information pages', 'Customer inquiry flow', 'Responsive across devices'] },
  { s: 'kundapura', n: 'Kundapura Edits Studio', cat: 'Creative Digital Experience', url: 'https://kundapura-edits-studio.onrender.com/', k: 'vid', big: true, cta: 'EXPLORE LIVE WEBSITE ↗',
    d: 'A creative website showcasing editing services, visual storytelling, portfolio content, and contact features.',
    pts: ['Editing services showcase', 'Portfolio content', 'Contact features'] },
  { s: 'hotel', n: 'Hotel Udupi Upachar', cat: 'Restaurant Website', url: 'https://devadigasampath238-hue.github.io/Hotel-Udupi-Upachar/', k: 'food', cta: 'VIEW LIVE WEBSITE ↗', d: 'A restaurant website for Hotel Udupi Upachar.' },
  { s: 'erp', n: 'Student ERP', cat: 'Education / ERP Platform', url: 'https://devadigasampath238-hue.github.io/student-erp/', k: 'erp', cta: 'VIEW LIVE WEBSITE ↗', d: 'A student ERP website featuring academic and student management interfaces.' },
  { s: 'temple', n: 'Sri Bramhalingeshwar Temple', cat: 'Temple Website', url: 'https://devadigasampath238-hue.github.io/SriBramhaLingeshwara/', k: 'tmp', cta: 'VIEW LIVE WEBSITE ↗', d: 'A digital temple website showcasing temple information and seva-related features.' },
]
const SERVICES = [
  ['Website Design & Development', 'Fast, responsive websites designed around your brand.'],
  ['Full-Stack Web Applications', 'Frontends, APIs and databases built as one system.'],
  ['Business Website Solutions', 'Clear, professional sites that present your business well.'],
  ['E-Commerce Development', 'Online stores with smooth browsing and checkout flows.'],
  ['UI/UX Design', 'Interfaces planned around how people actually use them.'],
  ['Website Redesign', 'Modernise an existing site without losing what works.'],
]
const STACK = ['React', 'Next.js', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Java', 'Spring Boot', 'Flutter', 'Tailwind CSS', 'Framer Motion']
// official brand logos from the simple-icons package (accurate, crisp, no image files needed)
type Ic = { path: string; hex: string }
const TECH: [Ic, string][] = [[siReact, 'React'], [siNextdotjs, 'Next.js'], [siJavascript, 'JavaScript'], [siTypescript, 'TypeScript'], [siNodedotjs, 'Node.js'], [siExpress, 'Express'], [siMongodb, 'MongoDB'], [siPostgresql, 'PostgreSQL'], [siMysql, 'MySQL'], [siFirebase, 'Firebase'], [siOpenjdk, 'Java (OpenJDK)'], [siSpringboot, 'Spring Boot'], [siPython, 'Python'], [siCplusplus, 'C++'], [siC, 'C'], [siDart, 'Dart'], [siFlutter, 'Flutter'], [siKotlin, 'Kotlin'], [siDjango, 'Django'], [siFlask, 'Flask'], [siFastapi, 'FastAPI'], [siDocker, 'Docker'], [siKubernetes, 'Kubernetes'], [siGit, 'Git'], [siGithub, 'GitHub'], [siGitlab, 'GitLab'], [siVercel, 'Vercel'], [siNetlify, 'Netlify'], [siRender, 'Render'], [siAmazonwebservices, 'AWS'], [siGooglecloud, 'Google Cloud'], [siHtml5, 'HTML'], [siCss3, 'CSS'], [siTailwindcss, 'Tailwind CSS'], [siSass, 'Sass'], [siFramer, 'Framer Motion'], [siVite, 'Vite'], [siFigma, 'Figma'], [siPostman, 'Postman'], [siJenkins, 'Jenkins'], [siJupyter, 'Jupyter'], [siOpencv, 'OpenCV'], [siTensorflow, 'TensorFlow'], [siPytorch, 'PyTorch']]
// optional real photos: drop files named restaurant, temple, finance, school, studio, homestay, clinic, shop, startup (.jpg/.png/.webp) into src/assets/photos
const PHOTOS = import.meta.glob('./assets/photos/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }) as Record<string, string>
const photoFor = (k: string) => { const f = Object.keys(PHOTOS).find(q => /\/([^/]+)\.\w+$/.exec(q)?.[1] === k); return f ? PHOTOS[f] : undefined }
const PK: Record<string, string> = { 'Restaurants & cafés': 'restaurant', 'Temples & trusts': 'temple', 'Finance & services': 'finance', 'Schools & coaching': 'school', 'Creators & studios': 'studio', 'Hotels & homestays': 'homestay', 'Homestays & hotels': 'homestay', 'Clinics & diagnostics': 'clinic', 'Hospitals & clinics': 'clinic', 'Shops & online stores': 'shop', 'Small online stores': 'shop', 'Startups': 'startup', 'You talk to the developer': 'why-talk', 'Built around your business': 'why-built', 'Responsive everywhere': 'why-responsive', 'Real, live work': 'why-live' }
const Ico = ({ t, ic }: { t: string; ic: ReactNode }) => { const src = photoFor(PK[t] || ''); return src ? <div className="ph"><img src={src} alt="" loading="lazy" /><span className="why-i">{ic}</span></div> : <span className="why-i">{ic}</span> }
const STEPS = [['Discover', 'Understand the business and objectives.'], ['Design', 'Create the visual direction and user experience.'], ['Develop', 'Build a responsive, functional website.'], ['Launch', 'Deploy, test, and optimize.'], ['Evolve', 'Improve and scale the experience.']]
const API = ((import.meta.env.VITE_API_URL as string) || '').trim().replace(/\/+$/, '').replace(/^(?!https?:\/\/)(.+)$/, 'https://$1')
const KINDS = ['fin', 'vid', 'food', 'erp', 'tmp']
const WA = (import.meta.env.VITE_WHATSAPP_NUMBER as string) || '919380916728'
const FS = (import.meta.env.VITE_API_URL as string) || ''

/* ---------- small pieces ---------- */
const Logo = ({ h = 52 }: { h?: number }) => {
  const srcs = ['/logo.png', '/previews/logo.png', '/icon-192.png'], [i, setI] = useState(0)
  return i < srcs.length ? <img className="logo" style={{ height: h }} src={srcs[i]} alt="CreavixWorld" onError={() => setI(i + 1)} /> : <span className="wm">CREAVIXWORLD</span>
}

function Tilt({ children }: { children: ReactNode }) {
  const r = useRef<HTMLDivElement>(null)
  return <div ref={r} className="bw" data-cursor="view"
    onMouseMove={e => { const b = r.current!.getBoundingClientRect(); r.current!.style.setProperty('--ry', ((e.clientX - b.left) / b.width - .5) * 10 + 'deg'); r.current!.style.setProperty('--rx', -((e.clientY - b.top) / b.height - .5) * 8 + 'deg') }}
    onMouseLeave={() => { r.current!.style.setProperty('--ry', '0deg'); r.current!.style.setProperty('--rx', '0deg') }}>{children}</div>
}
const Mock = ({ p, open }: { p: P; open: (p: P) => void }) => {
  // tries: backend screenshot -> local file -> live screenshot services -> CSS placeholder
  const srcs = [p.shot, `/previews/${p.s}.png`,
    `https://api.microlink.io/?url=${encodeURIComponent(p.url)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1440&viewport.height=900`,
    `https://image.thum.io/get/width/1280/crop/800/noanimate/${p.url}`].filter(Boolean) as string[]
  const [i, setI] = useState(0)
  useEffect(() => setI(0), [p.shot])
  return <Tilt><div className="bar"><b /><b /><b /><span style={{ marginLeft: 10 }}>{p.url.replace('https://', '')}</span></div>
    {i < srcs.length ? <button className="shot" onClick={() => { open({ ...p, shot: srcs[i] }); whoosh() }} aria-label={`Open ${p.n} preview`}><img key={srcs[i]} src={srcs[i]} alt={`${p.n} website`} loading="lazy" onError={() => setI(i + 1)} /></button>
      : <div className={`scr k-${p.k}`}><i /><i /><i /><i /><i /><i /><i /><i /></div>}</Tilt>
}
const Brand = ({ i }: { i: { path: string } }) => <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden><path d={i.path} /></svg>
const GH = 'https://github.com/devadigasampath238-hue'
const openWA = () => { click(); if (!WA) { dispatchEvent(new Event('wa-missing')); return } window.open(`https://wa.me/${WA}?text=${encodeURIComponent('Hi Sampath, I visited CreavixWorld and would like to discuss a website project.')}`, '_blank', 'noopener') }
const Socials = ({ btn }: { btn?: boolean }) => <div className="soc">
  <a href="https://www.instagram.com/creavixworld/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" onMouseEnter={hover} onClick={click}><Brand i={siInstagram} /></a>
  <a href={GH} target="_blank" rel="noopener noreferrer" aria-label="GitHub" onMouseEnter={hover} onClick={click}><Brand i={siGithub} /></a>
  <button onClick={openWA} aria-label="WhatsApp" onMouseEnter={hover}><Brand i={siWhatsapp} /></button>
  {btn && <a className="ghost" href={GH} target="_blank" rel="noopener noreferrer" onClick={click}>EXPLORE MY GITHUB ↗</a>}</div>
function Portrait({ small }: { small?: boolean }) {
  const r = useRef<HTMLDivElement>(null)
  useEffect(() => { const m = (e: MouseEvent) => { r.current?.style.setProperty('--mx', (e.clientX / innerWidth - .5) * 16 + 'px'); r.current?.style.setProperty('--my', (e.clientY / innerHeight - .5) * 16 + 'px') }; addEventListener('mousemove', m); return () => removeEventListener('mousemove', m) }, [])
  const ring = (n: number, rad: number, dr: number, c: string) => Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2; return <circle key={i} cx={50 + rad * Math.cos(t)} cy={50 + rad * Math.sin(t)} r={dr} fill={c} /> })
  return <motion.div ref={r} className={`pt ${small ? 'sm' : ''}`} initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: .3, ease: [.2, .7, .2, 1] }}>
    <svg className="dr" viewBox="0 0 100 100" aria-hidden>{ring(small ? 40 : 72, 48.5, .7, '#2878FF')}</svg>
    <svg className="dr b" viewBox="0 0 100 100" aria-hidden>{ring(small ? 28 : 48, 48.5, .5, '#8B42F5')}</svg>
    <div className="pg"><div className="pc"><img src="/sampath-dots.png" alt="Dotted portrait of Sampath Devadiga, founder of CreavixWorld" /></div></div></motion.div>
}
const Reveal = ({ children, d = 0 }: { children: ReactNode; d?: number }) => {
  const rm = useReducedMotion()
  return <motion.div initial={rm ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .8, delay: d, ease: [.2, .7, .2, 1] }}>{children}</motion.div>
}

/* ---------- loader ---------- */
function Loader({ done }: { done: () => void }) {
  const [n, setN] = useState(0)
  useEffect(() => { const t = setInterval(() => setN(v => Math.min(100, v + 4)), 55); return () => clearInterval(t) }, [])
  useEffect(() => { if (n === 100) { tone(520, .3); setTimeout(done, 350) } }, [n, done])
  return <motion.div className="ld" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .9, ease: [.7, 0, .2, 1] }}>
    <div><motion.div className="ln" initial={{ width: 0 }} animate={{ width: 220 }} transition={{ duration: 1 }} />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }}><Logo h={140} /></motion.div>
      <motion.p className="mu" style={{ letterSpacing: '.3em', fontSize: 12, margin: '18px 0' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>DIGITAL EXPERIENCES</motion.p>
      <div className="cnt">{n}</div>
      <button className="mu" style={{ marginTop: 20, fontSize: 12 }} onClick={done}>SKIP INTRO</button></div>
  </motion.div>
}

function LogoStage() {
  return <div className="ls" aria-hidden><div className="ls-r a" /><div className="ls-r b" />
    <motion.div className="ls-c" initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .3, ease: [.2, .7, .2, 1] }}><div className="ls-f"><Logo h={220} /></div></motion.div></div>
}
const FounderCard = () => <figure className="fc2"><Portrait small /><figcaption><b>Sampath Devadiga</b><span>Developer & Founder, CreavixWorld</span></figcaption></figure>
function BrandOrb() {
  const items = ['React', 'Next.js', 'Node.js', 'MongoDB', 'PostgreSQL', 'Java', 'Spring Boot', 'Flutter', 'Tailwind', 'Gemini AI']
  return <div className="orb" aria-hidden><div className="orb-r">{items.map((s, i) => <span key={s} style={{ '--a': `${i * 36}deg` } as React.CSSProperties}><b>{s}</b></span>)}</div><div className="orb-c"><Logo h={120} /></div></div>
}
type Plan = { summary: string; pages: string[]; features: string[]; tech: string[]; next_step: string }
const IDEAS = ['Homestay near Udupi', 'Clinic in Mangaluru', 'Startup in Kundapura', 'Online clothing store', 'Restaurant in Kundapura']
const EX = { q: 'A homestay near Kundapura that wants room enquiries, a photo gallery and a WhatsApp booking button', pages: ['Home', 'Rooms', 'Gallery', 'Nearby places', 'Contact'], features: ['Room enquiry form', 'Photo gallery', 'WhatsApp booking button', 'Map and directions'], tech: ['React', 'Tailwind CSS', 'Node.js'] }
function Planner() {
  const [txt, setTxt] = useState(''), [busy, setBusy] = useState(false), [plan, setPlan] = useState<Plan | null>(null), [err, setErr] = useState('')
  const run = async (t = txt) => {
    t = t.trim(); if (t.length < 5 || busy) { setErr('Describe your business in a few words.'); return }
    setErr(''); setBusy(true); setPlan(null); click()
    try {
      if (!API) throw new Error('The AI planner is not connected yet.')
      const r = await fetch(`${API}/api/plan`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ business: t }) }); const j = await r.json()
      if (!r.ok) throw new Error(j.error || 'Could not generate a plan.'); setPlan(j); tone(600, .25)
    } catch (e) { const m = (e as Error).message; setErr(m === 'Failed to fetch' ? 'Could not reach the server. Please try again.' : m) }
    setBusy(false)
  }
  const discuss = () => { const ta = document.querySelector<HTMLTextAreaElement>('textarea[name=message]'); if (ta && plan) ta.value = `AI plan for: ${txt}\nPages: ${plan.pages.join(', ')}\nFeatures: ${plan.features.join(', ')}\nI’d like to discuss this website plan.`; document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }
  return <section id="planner" className="w">
    <Reveal><span className="tag">WEBSITE PLANNER</span><h2>Let’s plan your website.</h2><p className="mu" style={{ marginTop: 12, maxWidth: 560 }}>Tell me what your business does and get a quick draft of the pages and features your website could have. It’s only a starting point. I’ll go through it with you myself and confirm the scope and price.</p></Reveal>
    <div className="pl"><div className="pl-in"><textarea value={txt} onChange={e => setTxt(e.target.value)} maxLength={400} rows={4} placeholder="e.g. A homestay near Udupi that wants room enquiries and a photo gallery" aria-label="Describe your business" />
      <div className="pl-ch">{IDEAS.map(x => <button key={x} onClick={() => { setTxt(x); run(x) }}>{x}</button>)}</div>
      <button className="fill" onClick={() => run()} disabled={busy}>{busy ? 'THINKING…' : 'GET A DRAFT PLAN'}</button>{err && <div className="er" role="alert">{err}</div>}</div>
      {busy && <div className="pl-out sk" aria-label="Generating"><Thinking steps={PLAN_STEPS} /><i /><i /><i /><i /><i /></div>}
      {!plan && !busy && <motion.div className="pl-out pl-ex" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="pl-ex-h"><span className="tag">EXAMPLE DRAFT</span><span className="mu">This is what your plan will look like</span></div>
        <p className="pl-ex-q">“{EX.q}”</p>
        {([['Pages', EX.pages], ['Key features', EX.features], ['Suggested tech', EX.tech]] as [string, string[]][]).map(([h, l]) => <div key={h}><b>{h}</b><div className="st">{l.map(x => <span key={x}>{x}</span>)}</div></div>)}
        <p className="mu">Then I go through it with you personally on WhatsApp and confirm the scope and price.</p>
        <div><button className="ghost" onClick={() => setTxt(EX.q)}>TRY THIS EXAMPLE</button></div></motion.div>}
      {plan && !busy && <motion.div className="pl-out" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <p>{plan.summary}</p>
        {([['Pages', plan.pages], ['Key features', plan.features], ['Suggested tech', plan.tech]] as [string, string[]][]).map(([h, l]) => <div key={h}><b>{h}</b><div className="st">{l.map((x, i) => <motion.span key={x} initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * .05 }}>{x}</motion.span>)}</div></div>)}
        <p className="mu">{plan.next_step}</p><div><button className="fill" onClick={discuss}>DISCUSS THIS PLAN ↗</button></div></motion.div>}
    </div></section>
}
type Msg = { role: 'user' | 'model'; text: string; err?: boolean; fx?: boolean }
const CHAT_STEPS = ['Reading your question…', 'Checking Sampath’s work and services…', 'Writing a reply…']
const PLAN_STEPS = ['Reading your business…', 'Choosing pages and features…', 'Picking the right tech…']
function Thinking({ steps }: { steps: string[] }) {
  const [s, setS] = useState(0)
  useEffect(() => { const t = setInterval(() => setS(v => v + 1), 1000); return () => clearInterval(t) }, [])
  const i = Math.min(Math.floor(s / 2), steps.length - 1)
  return <span className="think" role="status"><span className="think-d"><i /><i /><i /></span><AnimatePresence mode="wait"><motion.span key={s >= 9 ? 'slow' : i} className="think-t" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .2 }}>{s >= 9 ? 'Still working… the server may be waking up. Thanks for waiting.' : steps[i]}</motion.span></AnimatePresence></span>
}
function Typed({ text }: { text: string }) {
  const w = text.split(/(\s+)/), [n, setN] = useState(0), rm = useReducedMotion()
  useEffect(() => { if (rm || n >= w.length) return; const t = setTimeout(() => setN(v => Math.min(v + 2, w.length)), 22); return () => clearTimeout(t) }, [n, w.length, rm])
  return <>{rm ? text : w.slice(0, n).join('')}</>
}
const INSTANT: [RegExp, string][] = [
  [/start|begin|contact|whatsapp|call|talk|reach|hire/i, 'Message me on WhatsApp or send the contact form. We talk through your goals, then move through Discover, Design, Develop, Launch and Evolve.'],
  [/service|offer|what do you (do|build|make)/i, 'I offer: ' + SERVICES.map(x => x[0]).join(', ') + '. Tell me about your business and I’ll suggest where to start.'],
  [/best work|your work|portfolio|show me|examples?/i, 'Scroll up to the Work section: it has live websites I’ve built (a hotel, a temple, a financial company and more). Tap any card to open the real site.'],
  [/price|cost|charge|how much|budget|rate/i, 'It depends on the pages and features you need. Tell me about your project through the contact form or WhatsApp, and I’ll give you a clear quote.'],
  [/how long|time|days|weeks|deadline|duration/i, 'It depends on the size of the website. After you share your requirements, I confirm a realistic schedule with you before we begin.'],
  [/redesign|existing|old website|revamp/i, 'Yes. Website redesign is one of my services: I modernise the site without losing what already works.'],
  [/tech|stack|react|node|language|framework/i, 'React, Next.js, JavaScript, Node.js, Express, MongoDB, PostgreSQL, Java, Spring Boot, Flutter, Tailwind CSS and Framer Motion.'],
  [/where|location|kundapura|udupi|mangal|karnataka/i, 'I’m based in Kundapura and build websites for businesses across coastal Karnataka: Kundapura, Udupi, Mangaluru and nearby towns.'],
]
const QUICK = ['What services do you offer?', 'Show me your best work', 'How do I start a project?']
function Chatbot() {
  const [open, setOpen] = useState(false), [msgs, setMsgs] = useState<Msg[]>([]), [txt, setTxt] = useState(''), [busy, setBusy] = useState(false)
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => { const o = () => setOpen(true); addEventListener('open-chat', o); return () => removeEventListener('open-chat', o) }, [])
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, busy, open])
  const send = async (t: string) => {
    t = t.trim(); if (!t || busy) return
    const next: Msg[] = [...msgs, { role: 'user', text: t }]; setMsgs(next); setTxt(''); setBusy(true); tone(520, .06)
    const hit = INSTANT.find(([re]) => re.test(t))
    if (hit) { await new Promise(r => setTimeout(r, 380)); setMsgs([...next, { role: 'model', text: hit[1], fx: true }]); setBusy(false); return }
    try {
      if (!API) throw new Error('The assistant is not connected yet.')
      const r = await fetch(`${API}/api/chat`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next.filter(m => !m.err) }) }); const j = await r.json()
      if (!r.ok) throw new Error(j.error || 'Something went wrong.')
      setMsgs([...next, { role: 'model', text: j.reply, fx: true }])
    } catch (e) { const m = (e as Error).message; setMsgs([...next, { role: 'model', err: true, text: m === 'Failed to fetch' ? 'I couldn’t reach the server. Please try again, or use the contact form.' : m }]) }
    setBusy(false)
  }
  return <>
    <button className="cb-f" onClick={() => { setOpen(!open); click() }} aria-label={open ? 'Close assistant' : 'Open assistant'} aria-expanded={open}>{open ? <X size={20} /> : <MessageCircle size={20} />}<span>{open ? 'Close' : 'Chat'}</span></button>
    <AnimatePresence>{open && <motion.div className="cb" role="dialog" aria-label="CreavixWorld assistant" initial={{ opacity: 0, y: 20, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: .96 }} transition={{ duration: .25 }}>
      <div className="cb-h"><Logo h={36} /><div><b>Quick questions</b><small>Automated assistant · Sampath replies personally on WhatsApp</small></div></div>
      <div className="cb-b" data-lenis-prevent>
        <div className="cb-m bot">Hi! I’m an automated assistant. I can answer quick questions about services and projects. For anything specific, message Sampath on WhatsApp.</div>
        {msgs.map((m, i) => <motion.div key={i} className={`cb-m ${m.role === 'user' ? 'me' : 'bot'}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>{m.fx ? <Typed text={m.text} /> : m.text}</motion.div>)}
        {!msgs.length && <div className="cb-q">{QUICK.map(q => <button key={q} onClick={() => send(q)}>{q}</button>)}</div>}
        {busy && <div className="cb-m bot"><Thinking steps={CHAT_STEPS} /></div>}<div ref={end} /></div>
      <form className="cb-i" onSubmit={e => { e.preventDefault(); send(txt) }}><input value={txt} onChange={e => setTxt(e.target.value)} placeholder="Type your question…" maxLength={500} aria-label="Message" /><button aria-label="Send" disabled={busy || !txt.trim()}><Send size={18} /></button></form>
    </motion.div>}</AnimatePresence></>
}
function Glow() {
  const r = useRef<HTMLDivElement>(null)
  useEffect(() => { const m = (e: MouseEvent) => { r.current && (r.current.style.transform = `translate(${e.clientX - 300}px,${e.clientY - 300}px)`) }; addEventListener('mousemove', m); return () => removeEventListener('mousemove', m) }, [])
  return <div ref={r} className="glow" aria-hidden />
}
type Rv = { id: number; name: string; role: string; rating: number; text: string; project_id?: number | null }
const avg = (l: Rv[]) => l.length ? l.reduce((s, r) => s + r.rating, 0) / l.length : 0
const Stars = ({ n }: { n: number }) => <span className="stars" aria-label={`${n.toFixed(1)} out of 5`}>{'★'.repeat(Math.round(n))}<span className="off">{'★'.repeat(5 - Math.round(n))}</span></span>
function ProjectReviews({ list }: { list: Rv[] }) {
  const [open, setOpen] = useState(false)
  if (!list.length) return null
  return <div className="pr2"><button onClick={() => { setOpen(!open); click() }} aria-expanded={open}><Stars n={avg(list)} /><b>{avg(list).toFixed(1)}</b> · {list.length} client review{list.length > 1 ? 's' : ''}<span>{open ? 'Hide ▲' : 'See what our client says ▼'}</span></button>
    <AnimatePresence initial={false}>{open && <motion.div className="pr2-l" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{list.map((r, i) => <motion.figure key={r.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .08 }}><Stars n={r.rating} /><blockquote>{r.text}</blockquote><figcaption>{r.name}{r.role && <span className="mu"> · {r.role}</span>}</figcaption></motion.figure>)}</motion.div>}</AnimatePresence></div>
}
function Count({ to, dec = 0 }: { to: number; dec?: number }) {
  const [v, setV] = useState(0), ref = useRef<HTMLSpanElement>(null), rm = useReducedMotion()
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); if (rm) { setV(to); return } const t0 = performance.now(); const f = (t: number) => { const p = Math.min(1, (t - t0) / 1200); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) })
    io.observe(el); return () => io.disconnect()
  }, [to, rm])
  return <span ref={ref}>{v.toFixed(dec)}</span>
}
function StatsStrip({ n, reviews }: { n: number; reviews: Rv[] }) {  // real numbers only, computed from your data
  const items: [number, string, number][] = [[n, 'Live websites', 0], [STACK.length, 'Technologies', 0], ...(reviews.length ? [[reviews.length, 'Client reviews', 0], [avg(reviews), 'Average rating', 1]] as [number, string, number][] : [])]
  return <div className="stx w">{items.map(([v, l, d], i) => <Reveal key={l} d={i * .1}><div><b className="ac"><Count to={v} dec={d} /></b><span>{l}</span></div></Reveal>)}</div>
}
/* ---------- coastal karnataka ---------- */
const TOWNS = ['Kundapura', 'Udupi', 'Mangaluru']
const AUDIENCE: [ReactNode, string, string][] = [
  [<Rocket size={22} />, 'Startups', 'A sharp website and landing page to launch, pitch and get your first customers.'],
  [<BedDouble size={22} />, 'Homestays & hotels', 'Show your rooms and surroundings, and let guests enquire straight from their phone.'],
  [<ShoppingBag size={22} />, 'Small online stores', 'Product pages and simple ordering, so local sellers can reach customers beyond the town.'],
  [<Stethoscope size={22} />, 'Hospitals & clinics', 'Clear services, doctors and timings, with an easy way to request an appointment.'],
]
function Coastal({ go }: { go: (id: string) => void }) {
  return <section id="coastal" className="w coast">
    <div className="coast-bg" aria-hidden />
    <Reveal><span className="tag">PROUDLY LOCAL</span>
      <h2>Websites for coastal<br className="dbr" /> Karnataka’s <span className="ac">growing businesses.</span></h2>
      <p className="mu coast-lead">Tourists find homestays on their phones. Patients look up a clinic before they call. Shoppers compare stores online. I help businesses in Kundapura, Udupi and Mangaluru be easy to find, easy to trust and easy to contact.</p></Reveal>
    <div className="coast-g">
      <div>
        <Reveal><div className="coast-towns" aria-label="Areas served">{TOWNS.map(t => <span key={t}><MapPin size={15} />{t}</span>)}<span className="more">& nearby towns</span></div></Reveal>
        <div className="coast-a">{AUDIENCE.map(([ic, t, d], i) => <Reveal key={t} d={i * .08}><article className="coast-c"><Ico t={t} ic={ic} /><h3>{t}</h3><p>{d}</p></article></Reveal>)}</div>
        <Reveal d={.2}><div className="coast-b"><button className="fill" onClick={openWA}>DISCUSS YOUR BUSINESS ↗</button><a className="ghost" href="#work" onClick={e => { e.preventDefault(); go('work') }}>SEE MY WORK</a></div></Reveal>
      </div>
      <Reveal d={.15}><div className="coast-v">
        <figure className="cv-a"><img src={coastRoad} alt="Aerial view of the coastal highway beside the Arabian Sea and backwaters in coastal Karnataka" loading="lazy" /></figure>
        <figure className="cv-b"><img src={coastBeach} alt="Fishing boats on the calm sea along the Karnataka coast" loading="lazy" /></figure>
        <div className="cv-badge"><span className="cv-dot" /><div><b>Based in Kundapura</b><small>Serving the Karnataka coast</small></div></div>
        <div className="cv-logo"><Logo h={46} /></div>
      </div></Reveal>
    </div>
  </section>
}

/* ---------- marketing sections ---------- */
const INDUSTRIES: [ReactNode, string, string, string?][] = [
  [<Utensils size={24} />, 'Restaurants & cafés', 'Digital menus, table booking and a WhatsApp order button.', 'Hotel Udupi Upachar'],
  [<Landmark size={24} />, 'Temples & trusts', 'Seva details, events, donations and timings in one place.', 'Sri Bramhalingeshwar Temple'],
  [<Building2 size={24} />, 'Finance & services', 'Trust-building sites with clear services and enquiry forms.', 'Trust Credit Solutions'],
  [<GraduationCap size={24} />, 'Schools & coaching', 'Course pages, admissions enquiries and student portals.', 'Student ERP'],
  [<Clapperboard size={24} />, 'Creators & studios', 'Portfolio sites that show your work the way it deserves.', 'Kundapura Edits Studio'],
  [<BedDouble size={24} />, 'Hotels & homestays', 'Rooms, photo galleries and direct booking enquiries.'],
  [<Stethoscope size={24} />, 'Clinics & diagnostics', 'Services, timings, doctors and appointment requests.'],
  [<ShoppingBag size={24} />, 'Shops & online stores', 'Product pages and smooth checkout for local sellers.'],
]
function Industries({ go }: { go: (id: string) => void }) {
  return <section id="industries" className="w ind">
    <Reveal><span className="tag">WHO I BUILD FOR</span><h2>Websites for every<br className="dbr" /> <span className="ac">kind of business.</span></h2>
      <p className="mu ind-lead">If your customers look for you on their phone, you need a website that works there. Here is where I have already helped, and where I can help next.</p></Reveal>
    <div className="ind-g">{INDUSTRIES.map(([ic, t, d, ex], i) => <Reveal key={t} d={(i % 4) * .07}><article className="ind-c">
      <Ico t={t} ic={ic} /><h3>{t}</h3><p>{d}</p>
      {ex ? <button className="ind-ex" onClick={() => { click(); go('work') }}>Built: {ex} <ArrowRight size={14} /></button> : <span className="ind-soon">Ready to build yours</span>}</article></Reveal>)}</div>
  </section>
}

const INCLUDED = ['Looks great on phones, tablets and desktops', 'Contact form that sends enquiries straight to your email', 'WhatsApp chat button so customers can reach you instantly', 'Fast loading pages with clean, modern design', 'Search-friendly page titles and descriptions', 'Your logo, colours and content built into the design', 'Deployed live on the web and tested before handover']
function Included() {
  return <section id="included" className="w inc">
    <div className="inc-g">
      <Reveal><span className="tag">EVERY WEBSITE INCLUDES</span><h2>Everything you need<br className="dbr" /> to get <span className="ac">found.</span></h2>
        <ul className="inc-l">{INCLUDED.map(t => <li key={t}><span><Check size={16} /></span>{t}</li>)}</ul>
        <button className="fill" onClick={openWA}>ASK ME ABOUT YOUR WEBSITE ↗</button></Reveal>
      <Reveal d={.15}><BrandOrb /></Reveal>
    </div>
  </section>
}
function CtaBand() {
  return <section className="w cta-s"><Reveal><div className="cta">
    <div className="cta-bg" aria-hidden><i /><i /></div>
    <div className="cta-logo"><Logo h={92} /></div>
    <div className="cta-tx"><span className="tag">LET’S WORK TOGETHER</span><h2>Your business deserves a website that works as hard as you do.</h2>
      <p>Tell me what you do. I’ll reply personally and suggest the right pages and features.</p>
      <div className="cta-b"><button className="fill" onClick={openWA}>CHAT ON WHATSAPP ↗</button><a className="ghost" href="#contact" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>SEND AN INQUIRY</a></div></div>
  </div></Reveal></section>
}
function Promo({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return <aside className="promo"><div className="promo-l"><Logo h={72} /></div><h3>{title}</h3><p>{text}</p>{children}</aside>
}

const SC: [string, string, string, string][] = [
  ['sc-market', 'Marketing', 'Be found by local customers', 'Google visibility, social links and WhatsApp enquiries, built into the site from day one.'],
  ['sc-uiux', 'UI / UX design', 'Clean screens people enjoy using', 'Simple layouts, clear buttons and a feel that suits your business.'],
  ['sc-responsive', 'Responsive', 'One site, every screen', 'Phones, tablets and desktops all get a proper layout, and Google prefers it.'],
  ['sc-process', 'Process', 'Plan, build, test, release', 'A clear path from idea to live website, with support after launch.'],
  ['sc-dash', 'Dashboards', 'Admin panels and automation', 'See enquiries, bookings and numbers in one place, without spreadsheets.'],
]
function Showcase() {
  const items = SC.filter(([k]) => photoFor(k))
  if (!items.length) return null
  return <section className="w sc" id="approach">
    <Reveal><span className="tag">WHAT YOU GET</span><h2>Design, build,<br />launch, grow.</h2></Reveal>
    <div className="sc-g">{items.map(([k, tg, t, d], i) => <Reveal key={k} d={i * .06}><article className={`sc-c sc-${k.slice(3)}`}><div className="sc-i"><img src={photoFor(k)} alt={t} loading="lazy" /></div><div className="sc-b"><span className="sc-t">{tg}</span><h3>{t}</h3><p>{d}</p></div></article></Reveal>)}</div>
  </section>
}

function Reviews({ list, projects }: { list: Rv[]; projects: P[] }) {
  const [s, setS] = useState<'idle' | 'load' | 'ok' | 'err'>('idle'), [msg, setMsg] = useState(''), [rate, setRate] = useState(5), [hov, setHov] = useState(0), [pid, setPid] = useState('')
  const pname = (id?: number | null) => projects.find(p => p.s === String(id))?.n
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); if (!pid) { setS('err'); setMsg('Please choose which website we built for you.'); return } const f = e.currentTarget, d = Object.fromEntries(new FormData(f)); setS('load')
    try {
      if (!API) throw new Error('Reviews backend is not connected (set VITE_API_URL).')
      const r = await fetch(`${API}/api/reviews`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...d, rating: rate }) }); const j = await r.json()
      if (!r.ok) throw new Error(j.error || 'Could not submit your review.'); setS('ok'); f.reset(); setRate(5); setPid(''); tone(600, .3)
    } catch (x) { setS('err'); setMsg((x as Error).message === 'Failed to fetch' ? 'Could not reach the server. Please try again.' : (x as Error).message || 'Could not submit your review.') }
  }
  const n = list.length, a = avg(list)
  return <section id="reviews" className="w">
    <Reveal><span className="tag">CLIENT REVIEWS</span><h2>Straight from<br />my clients.</h2></Reveal>
    <Reveal d={.1}><div className="rvh">
      <div className="rvh-top">
        {n ? <div className="rvh-sc"><b>{a.toFixed(1)}</b><div><Stars n={a} /><span>{n} approved review{n > 1 ? 's' : ''}</span></div></div> : <div className="rvh-sc"><b>★</b><div><span>Reviews from real clients</span></div></div>}
        <p>Every review is checked by me before it appears here.</p>
      </div>
      {n ? <div className={`rvh-g${n < 3 ? ' few' : ''}`}>{list.map((r, i) => <Reveal key={r.id} d={i * .08}><figure className={i === 0 && n >= 3 ? 'feat' : ''}><span className="rvh-q" aria-hidden>“</span><Stars n={r.rating} /><blockquote>{r.text}</blockquote><figcaption><span className="av" aria-hidden>{(r.name || '?').trim().charAt(0).toUpperCase()}</span><div><b>{r.name}</b>{r.role && <small>{r.role}</small>}</div></figcaption>{pname(r.project_id) && <span className="tag">Website: {pname(r.project_id)}</span>}</figure></Reveal>)}</div>
        : <div className="rvh-e"><Stars n={5} /><h3>Your review could be the first one here.</h3><p>Worked with me? Share your experience below. It takes a minute.</p><a className="fill" href="#review-form" onClick={e => { e.preventDefault(); document.getElementById('review-form')?.scrollIntoView({ behavior: 'smooth' }) }}>WRITE A REVIEW ↓</a></div>}
    </div></Reveal>
    <div className="two"><Promo title="Worked with me?" text="Your honest review helps the next business owner decide. It takes a minute, and it appears under your website once approved." />
    <form id="review-form" onSubmit={send} aria-label="Write a review">
      <div className="f"><span className="mu">Which website did we build for you?</span><div className="chips" role="radiogroup" aria-label="Website">{[...projects.map(p => [p.s, p.n] as [string, string]), ['other', 'Another website'] as [string, string]].map(([v, n]) => <button type="button" key={v} role="radio" aria-checked={pid === v} className={pid === v ? 'on' : ''} onClick={() => { setPid(v); click() }}>{n}</button>)}<input type="hidden" name="project_id" value={pid} /></div></div>
      <label>Name<input name="name" required maxLength={80} /></label><label>Business / role (optional)<input name="role" maxLength={80} /></label>
      <div className="f"><span className="mu">Your rating</span><div className="rate" role="radiogroup" aria-label="Rating">{[1, 2, 3, 4, 5].map(n => <button type="button" key={n} role="radio" aria-checked={rate === n} aria-label={`${n} star${n > 1 ? 's' : ''}`} className={n <= (hov || rate) ? 'on' : ''} onMouseEnter={() => setHov(n)} onMouseLeave={() => setHov(0)} onClick={() => setRate(n)}>★</button>)}</div></div>
      <label className="f">Your review<textarea name="text" rows={4} required minLength={10} maxLength={600} /></label>
      <div className="f"><button className="fill" disabled={s === 'load'}>{s === 'load' ? 'SENDING…' : 'SUBMIT REVIEW'}</button></div>
      {s === 'ok' && <motion.div className="msg" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>Thank you! Your review will appear under your website after approval.</motion.div>}{s === 'err' && <div className="msg er" role="alert">{msg}</div>}
    </form></div></section>
}

/* ---------- merged extras: rotator, film, why us, FAQ, back to top ---------- */
const WORDS = ['business websites', 'full-stack web apps', 'online stores', 'digital experiences']
function Rotator() {
  const [i, setI] = useState(0), rm = useReducedMotion()
  useEffect(() => { if (rm) return; const t = setInterval(() => setI(v => (v + 1) % WORDS.length), 2400); return () => clearInterval(t) }, [rm])
  return <div className="rot" aria-live="off"><span className="mu">Currently crafting</span>
    <span className="rot-w"><AnimatePresence mode="wait"><motion.b key={i} className="ac" initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} transition={{ duration: .35 }}>{WORDS[i]}</motion.b></AnimatePresence></span></div>
}

const CAPS: [number, number, string][] = [[0.3, 3, 'It starts with a spark.'], [3.2, 7.2, 'Interfaces, code and craft.']]
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
function Film() {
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
      <Reveal><span className="tag">THE FILM</span><h2>Where ideas become<br /><span className="ac">experiences.</span></h2></Reveal>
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

const DEMO: [string, string][] = [['me', 'Do you have a room free this weekend?'], ['bot', 'Yes! Two rooms are free from Saturday. Shall I send rates and photos on WhatsApp?'], ['me', 'Yes please'], ['bot', 'Done. The owner will message you in a few minutes.']]
const AIF: [ReactNode, string, string][] = [
  [<MessageSquare size={20} />, 'A 24/7 AI assistant', 'Answers visitors in seconds, day or night, and hands real enquiries to you on WhatsApp.'],
  [<Rocket size={20} />, 'Instant plans and quotes', 'Tools like the planner on this site turn a customer’s idea into a clear draft while they are still on your page.'],
  [<Layers size={20} />, 'Content written with AI', 'Product descriptions, service pages and captions drafted fast, then checked by a human.'],
  [<Clapperboard size={20} />, 'Banners and visuals', 'Generative images and graphics for offers and festivals, without waiting days for a designer.'],
  [<Gauge size={20} />, 'Replies in more languages', 'The assistant can answer in English, Kannada and Hindi, so more local customers feel at home.'],
  [<Check size={20} />, 'Always with a human', 'AI handles the quick questions. You and I handle the decisions, the prices and the relationship.'],
]
function GenAI() {
  const [n, setN] = useState(0), rm = useReducedMotion()
  useEffect(() => { if (rm) { setN(DEMO.length); return } const t = setInterval(() => setN(v => v >= DEMO.length + 2 ? 0 : v + 1), 1500); return () => clearInterval(t) }, [rm])
  const typing = n < DEMO.length && DEMO[n][0] === 'bot'
  return <section id="gen-ai" className="w gai">
    <Reveal><span className="tag">WEBSITES + GEN AI</span><h2>Websites that answer,<br />plan and sell for you.</h2>
      <p className="mu" style={{ marginTop: 12, maxWidth: 620 }}>Customers expect an instant reply. A normal website waits for you. A website with generative AI talks to every visitor, around the clock, even when you are asleep. I build that into your site, so a small business can compete like a big one.</p></Reveal>
    <div className="gai-w">
      <Reveal><div className="gai-d" aria-label="Example AI chat">
        <div className="gai-dh"><span className="dots"><i /><i /><i /></span><b>Example: AI assistant on a homestay site</b></div>
        <div className="gai-db">{DEMO.slice(0, n).map(([w, t], i) => <motion.div key={i} className={`gai-m ${w}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{t}</motion.div>)}{typing && <div className="gai-m bot gai-ty"><i /><i /><i /></div>}</div>
        <div className="gai-df"><span>Example conversation. Not a real customer.</span></div>
      </div></Reveal>
      <div className="gai-g">{AIF.map(([ic, t, d], i) => <Reveal key={t} d={i * .06}><div className="gai-c"><span className="why-i">{ic}</span><div><h3>{t}</h3><p>{d}</p></div></div></Reveal>)}</div>
    </div>
    <Reveal d={.1}><div className="gai-b"><div><b>Want to see it working?</b><span>The Chat button on this site is a live AI assistant, and the planner above is AI too.</span></div>
      <div className="gai-bt"><button className="fill" onClick={() => dispatchEvent(new Event('open-chat'))}>TRY THE AI ASSISTANT</button><button className="ghost" onClick={() => document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' })}>PLAN MY AI WEBSITE</button></div></div></Reveal>
  </section>
}

const WHY: [ReactNode, string, string][] = [
  [<MessageSquare size={22} />, 'You talk to the developer', 'No account managers. You message me, and I reply myself.'],
  [<Layers size={22} />, 'Built around your business', 'Every site starts with a conversation about what the business actually needs.'],
  [<Smartphone size={22} />, 'Responsive everywhere', 'Phones, tablets and desktops get the same care.'],
  [<Gauge size={22} />, 'Real, live work', 'A hotel, a temple, a financial company and more. Open any of them from the Work section.'],
]
function WhyUs() {
  const mv = (e: React.MouseEvent<HTMLElement>) => { const b = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--x', e.clientX - b.left + 'px'); e.currentTarget.style.setProperty('--y', e.clientY - b.top + 'px') }
  return <section className="w why" id="why">
    <Reveal><span className="tag">WHY CREAVIXWORLD</span><h2>Simple, direct,<br />done properly.</h2></Reveal>
    <div className="why-g">{WHY.map(([ic, t, d], i) => <Reveal key={t} d={i * .08}><article className="why-c" onMouseMove={mv}><Ico t={t} ic={ic} /><h3>{t}</h3><p>{d}</p></article></Reveal>)}</div>
  </section>
}

const QA: [string, string][] = [
  ['How much does a website cost?', 'It depends on the pages and features you need. Tell me about your project through the contact form or WhatsApp, and I’ll give you a clear quote.'],
  ['How long does it take?', 'It depends on the size of the website. After you share your requirements, I confirm a realistic schedule with you before we begin.'],
  ['Can you redesign my existing website?', 'Yes. Website redesign is one of my services: I modernise the site without losing what already works.'],
  ['Which technologies do you use?', 'React, Next.js, JavaScript, Node.js, Express, MongoDB, PostgreSQL, Java, Spring Boot, Flutter, Tailwind CSS and Framer Motion.'],
  ['Do you use AI in websites?', 'Yes. Where it helps a business, I add generative AI features: a chat assistant that answers visitors instantly, planning and quote tools, and help with content. Try the Chat button on this site to see one working.'],
  ['How do we get started?', 'Message me on WhatsApp or send the contact form. We talk through your goals, then move through Discover, Design, Develop, Launch and Evolve.'],
]
function FAQ() {
  const [o, setO] = useState<number | null>(0)
  return <section id="faq" className="w faq">
    <Reveal><span className="tag">FAQ</span><h2>Good questions.</h2></Reveal>
    <div className="two top"><div className="faq-l">{QA.map(([q, a], i) => <Reveal key={q} d={i * .05}><div className={`faq-i ${o === i ? 'on' : ''}`}>
      <button onClick={() => { setO(o === i ? null : i); click() }} aria-expanded={o === i}><em>{String(i + 1).padStart(2, '0')}</em><span>{q}</span><b className="faq-pl"><Plus size={18} /></b></button>
      <AnimatePresence initial={false}>{o === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .3 }}>{a}</motion.p>}</AnimatePresence></div></Reveal>)}</div><Promo title="Still have a question?" text="Message me on WhatsApp. I reply myself, usually with a clear answer and next step."><button className="fill" onClick={openWA}>CHAT ON WHATSAPP ↗</button></Promo></div>
  </section>
}

function BackToTop() {
  const [p, setP] = useState(0)
  useEffect(() => { const on = () => setP(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)); on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on) }, [])
  const C = 2 * Math.PI * 22
  return <AnimatePresence>{p > .06 && <motion.button className="btt" aria-label="Back to top" initial={{ opacity: 0, scale: .6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .6 }} onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>
    <svg viewBox="0 0 50 50" aria-hidden><circle cx="25" cy="25" r="22" className="bg" /><circle cx="25" cy="25" r="22" className="fg" strokeDasharray={C} strokeDashoffset={C * (1 - p)} /></svg><ArrowUp size={18} /></motion.button>}</AnimatePresence>
}

/* ---------- hero video (replaces the logo stage) ---------- */
function HeroVideo() {
  const vid = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true), [t, setT] = useState(0), [dur, setDur] = useState(10)
  useEffect(() => { vid.current?.play().catch(() => {}) }, [])
  const mute = () => { const v = vid.current; if (!v) return; v.muted = !v.muted; setMuted(v.muted); v.play().catch(() => {}) }
  const full = () => { const v = vid.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null; if (!v) return; v.requestFullscreen ? v.requestFullscreen().catch(() => {}) : v.webkitEnterFullscreen?.() }
  const cap = CAPS.find(([a, b]) => t >= a && t < b)
  return <motion.div className="hv" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .3, ease: [.2, .7, .2, 1] }}>
    <video ref={vid} poster="/creavix-film-poster.jpg" autoPlay muted loop playsInline preload="auto" disablePictureInPicture controlsList="nodownload noremoteplayback" aria-label="CreavixWorld brand film"
      onTimeUpdate={e => setT(e.currentTarget.currentTime)} onLoadedMetadata={e => setDur(e.currentTarget.duration || 10)}>
      <source src="/creavix-film.mp4" type="video/mp4" /><source src="/previews/creavix-film.mp4" type="video/mp4" />
    </video>
    <div className="film-sh" aria-hidden />
    <AnimatePresence mode="wait">{cap && <motion.p key={cap[2]} className="film-cap" initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .5 }}>{cap[2]}</motion.p>}</AnimatePresence>
    <div className="film-ct">
      <span className="film-tm">{fmt(t)} / {fmt(dur)}</span>
      <div className="film-pg" aria-hidden><i style={{ width: `${t / dur * 100}%` }} /></div>
      <button onClick={mute} aria-label={muted ? 'Turn sound on' : 'Mute'}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
      <button onClick={full} aria-label="Fullscreen"><Maximize size={18} /></button>
    </div>
  </motion.div>
}

/* ---------- app ---------- */
export default function App() {
  const [intro, setIntro] = useState(() => { try { return !sessionStorage.getItem('cw-intro') } catch { return true } })
  const [menu, setMenu] = useState(false), [snd, setSnd] = useState(soundOn), [scrolled, setScrolled] = useState(false), [active, setActive] = useState('home')
  const [open, setOpen] = useState<number | null>(null), [modal, setModal] = useState<P | null>(null), [projects, setProjects] = useState<P[]>(PROJECTS), [dbg, setDbg] = useState(''), [reviews, setReviews] = useState<Rv[]>([]), [cur, setCur] = useState('')
  const [st, setSt] = useState<{ s: 'idle' | 'load' | 'ok' | 'err'; m?: string }>({ s: 'idle' }), [errs, setErrs] = useState<Record<string, string>>({})
  const progRef = useRef<HTMLDivElement>(null), dot = useRef<HTMLDivElement>(null), prRef = useRef<HTMLDivElement>(null), lenis = useRef<Lenis | null>(null)
  const rm = useReducedMotion()
  const [fs, sendFs] = useForm('mqppovvy'), formRef = useRef<HTMLFormElement>(null)
  useEffect(() => { if (fs.succeeded) { tone(600, .3); formRef.current?.reset() } }, [fs.succeeded])

  const finish = () => { try { sessionStorage.setItem('cw-intro', '1') } catch {}; setIntro(false) }
  const go = (id: string) => { setMenu(false); whoosh(); const el = document.getElementById(id); if (el) lenis.current ? lenis.current.scrollTo(el, { offset: -60 }) : el.scrollIntoView() }
  const toggleSound = () => { soundOn = !soundOn; try { localStorage.setItem('cw-sound', soundOn ? '1' : '0') } catch {}; setSnd(soundOn); click() }

  useEffect(() => {
    if (rm) return
    const l = new Lenis(); lenis.current = l
    let raf = 0; const loop = (t: number) => { l.raf(t); raf = requestAnimationFrame(loop) }; raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); l.destroy() }
  }, [rm])
  useEffect(() => {
    const on = () => { setScrolled(scrollY > 30); progRef.current && (progRef.current.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`) }; on(); addEventListener('scroll', on, { passive: true })
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { setActive(e.target.id); if (e.target.id === 'about') prRef.current?.classList.add('in') } }), { threshold: .35 })
    NAV.forEach(i => { const el = document.getElementById(i); el && io.observe(el) })
    return () => { removeEventListener('scroll', on); io.disconnect() }
  }, [])
  useEffect(() => { if (!API) { setDbg('API ERROR: VITE_API_URL is not set in this build (set it, then redeploy)'); return } const load = () => fetch(`${API}/api/projects`).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() }).then((l: any[]) => { setDbg(`API ok: ${API} · ${l.length} websites`); return l.length && setProjects(l.map((x, i) => ({ s: String(x.id), n: x.title, cat: x.category, url: x.url, d: x.description, k: KINDS[i % 5], big: !!x.featured, cta: x.featured ? 'EXPLORE LIVE WEBSITE ↗' : 'VIEW LIVE WEBSITE ↗', shot: x.shot_url ? (/^https?:/.test(x.shot_url) ? x.shot_url : API + x.shot_url) : undefined }))) }).catch(e => { console.warn('[CreavixWorld] backend unreachable:', API, e); setDbg(`API ERROR ${API}: ${e.message} (check CORS / https)`) }); load(); const t = setInterval(load, 20000); return () => clearInterval(t) }, [])
  useEffect(() => { if (!API) return; const l = () => fetch(`${API}/api/reviews`).then(r => r.json()).then(setReviews).catch(() => {}); l(); const t = setInterval(l, 30000); return () => clearInterval(t) }, [])
  useEffect(() => { try { if (!API || sessionStorage.getItem('cw-hit')) return; sessionStorage.setItem('cw-hit', '1'); fetch(`${API}/api/hit`, { method: 'POST', keepalive: true }).catch(() => {}) } catch { /* private mode */ } }, [])
  useEffect(() => { const w = () => { go('contact'); setSt({ s: 'err', m: 'WhatsApp is not configured yet. Set VITE_WHATSAPP_NUMBER in .env, then rebuild.' }) }; addEventListener('wa-missing', w); const k = (e: KeyboardEvent) => e.key === 'Escape' && setModal(null); addEventListener('keydown', k); return () => { removeEventListener('wa-missing', w); removeEventListener('keydown', k) } }, [])
  useEffect(() => { // magnetic buttons
    if (!matchMedia('(pointer:fine)').matches) return
    const mv = (e: MouseEvent) => document.querySelectorAll<HTMLElement>('.fill,.pill,.soc a,.soc button').forEach(el => { const b = el.getBoundingClientRect(), dx = e.clientX - b.left - b.width / 2, dy = e.clientY - b.top - b.height / 2; el.style.transform = Math.hypot(dx, dy) < 90 ? `translate(${dx * .25}px,${dy * .25}px)` : '' })
    addEventListener('mousemove', mv); return () => removeEventListener('mousemove', mv)
  }, [])
  useEffect(() => { // custom cursor (fine pointers only)
    if (!matchMedia('(pointer:fine)').matches) return
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0
    const mv = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY
      const t = (e.target as HTMLElement).closest('[data-cursor],a,button,input,select,textarea') as HTMLElement | null
      setCur(!t ? '' : t.dataset.cursor === 'view' ? 'v' : 'h')
    }
    const loop = () => { cx += (x - cx) * .18; cy += (y - cy) * .18; if (dot.current) dot.current.style.transform = `translate(${cx}px,${cy}px)`; raf = requestAnimationFrame(loop) }
    addEventListener('mousemove', mv); raf = requestAnimationFrame(loop)
    return () => { removeEventListener('mousemove', mv); cancelAnimationFrame(raf) }
  }, [])
  const hero = (e: React.MouseEvent<HTMLElement>) => { const o = e.currentTarget.querySelector('.obj') as HTMLElement | null; if (!o) return; o.style.setProperty('--ry', (e.clientX / innerWidth - .5) * 50 + 'deg'); o.style.setProperty('--rx', -(e.clientY / innerHeight - .5) * 40 + 'deg') }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const f = e.currentTarget, d = Object.fromEntries(new FormData(f)) as Record<string, string>, er: Record<string, string> = {}
    if (!d.name?.trim()) er.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(d.email || '')) er.email = 'Enter a valid email address.'
    if ((d.message || '').trim().length < 10) er.message = 'Tell me a little more (10+ characters).'
    setErrs(er); if (Object.keys(er).length) return
    setSt({ s: 'idle' })
    if (API) fetch(`${API}/api/enquiries`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...d, skip_email: true }) }).catch(e => console.warn('[CreavixWorld] could not save enquiry copy to backend', e)) // copy for the admin dashboard
    await sendFs(e) // Formspree (React SDK) sends the form
  }
  const field = (k: string, label: string, props: object = {}, cls = '') => <label className={cls}>{label}<input name={k} {...props} aria-invalid={!!errs[k]} />{errs[k] && <span className="er" role="alert">{errs[k]}</span>}<ValidationError field={k} errors={fs.errors} className="er" /></label>
  const big = projects.filter(p => p.big), small = projects.filter(p => !p.big)
  const hl: ReactNode[] = ['HEY, I’M SAMPATH.', <>I BUILD <span className="ac">DIGITAL</span></>, <span className="ac">EXPERIENCES.</span>]

  return <>
    <a href="#home" className="pill" style={{ position: 'fixed', left: -999, zIndex: 99 }} onFocus={e => (e.currentTarget.style.left = '12px')}>Skip to content</a>
    <AnimatePresence>{intro && <Loader done={finish} />}</AnimatePresence>
    {dbg && /debug/.test(location.search) && <div style={{ position: 'fixed', left: 10, top: 70, zIndex: 99, background: '#11121A', color: '#fff', padding: '8px 12px', borderRadius: 8, font: '12px monospace' }}>{dbg}</div>}<Chatbot /><Glow /><div className="prog" ref={progRef} /><button className="wa-f" onClick={openWA} aria-label="Chat on WhatsApp"><Brand i={siWhatsapp} /></button><BackToTop />
    <div ref={dot} className={`cd ${cur}`} aria-hidden><span>{cur === 'v' ? 'VIEW PROJECT ↗' : ''}</span></div>
    <nav className={scrolled ? 's' : ''} aria-label="Main">
      <a href="#home" onClick={e => { e.preventDefault(); go('home') }} aria-label="CreavixWorld home"><Logo /></a>
      <div className="links">{NAV.slice(0, 4).map(i => <a key={i} href={'#' + i} className={active === i ? 'on' : ''} onMouseEnter={hover} onClick={e => { e.preventDefault(); go(i) }}>{i.toUpperCase()}</a>)}</div>
      <div className="r">
        <button onClick={toggleSound} aria-pressed={snd} aria-label={snd ? 'Mute sound' : 'Enable sound'}>{snd ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
        <a className="pill" href="#contact" onMouseEnter={hover} onClick={e => { e.preventDefault(); go('contact') }}>LET’S TALK ↗</a>
        <button onClick={() => { setMenu(true); click() }} aria-label="Open menu"><Menu size={22} /></button>
      </div>
    </nav>
    <AnimatePresence>{menu && <motion.div className="ov" role="dialog" aria-modal="true" aria-label="Menu" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .6, ease: [.7, 0, .2, 1] }}>
      <div className="ov-logo"><Logo h={56} /></div><button style={{ position: 'absolute', top: 22, right: 24 }} onClick={() => { setMenu(false); click() }} aria-label="Close menu"><X size={26} /></button>
      {NAV.map((i, k) => <motion.a key={i} href={'#' + i} onMouseEnter={hover} onClick={e => { e.preventDefault(); go(i) }} initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .15 + k * .07 }}><small>0{k + 1}</small>{i.toUpperCase()}</motion.a>)}
    </motion.div>}</AnimatePresence>

    <AnimatePresence>{modal && <motion.div className="mod" role="dialog" aria-modal="true" aria-label={modal.n} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModal(null)}>
      <motion.div className="mc" initial={{ scale: .94, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .96, opacity: 0 }} onClick={e => e.stopPropagation()}>
        <div className="bar"><b /><b /><b /><span style={{ marginLeft: 10 }}>{modal.url.replace('https://', '')}</span><button style={{ marginLeft: 'auto' }} onClick={() => setModal(null)} aria-label="Close preview"><X size={18} /></button></div>
        <div className="ms"><img src={(modal.shot || `/previews/${modal.s}.png`)} alt={`${modal.n} full preview`} /></div>
        <a className="fill" href={modal.url} target="_blank" rel="noopener noreferrer">OPEN LIVE WEBSITE ↗</a></motion.div></motion.div>}</AnimatePresence>
    <main>
      <section id="home" className="hero w" style={{ padding: '110px clamp(20px,5vw,72px) clamp(32px,6vw,72px)' }} onMouseMove={hero}>
        <div>
          <div className="badge"><i />WEB DEVELOPMENT FOR COASTAL KARNATAKA</div>
          <h1>{hl.map((l, i) => <motion.span key={i} style={{ display: 'block', overflow: 'hidden' }}><motion.span style={{ display: 'block' }} initial={rm ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ delay: (intro ? 1.6 : .1) + i * .12, duration: .9, ease: [.2, .7, .2, 1] }} className="">{l}</motion.span></motion.span>)}</h1>
          <Rotator />
          <p>I’m Sampath, a developer from Kundapura, and CreavixWorld is the name I work under. I help coastal Karnataka businesses get online. My work so far includes a hotel, a temple, a financial services company and more.</p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a className="fill" href="#work" onMouseEnter={hover} onClick={e => { e.preventDefault(); go('work') }}>EXPLORE MY WORK ↘</a>
            <a className="ghost" href="#contact" onMouseEnter={hover} onClick={e => { e.preventDefault(); go('contact') }}>LET’S BUILD SOMETHING ↗</a><a className="ghost" href="#planner" onMouseEnter={hover} onClick={e => { e.preventDefault(); go('planner') }}>PLAN MY WEBSITE</a></div><Socials />
        </div>
        <HeroVideo />
      </section>

      <div className="mq" role="region" aria-label="Technologies I work with"><div>{[...TECH, ...TECH].map(([ic, n], i) => <span key={i} className="tc" aria-hidden={i >= TECH.length}><svg viewBox="0 0 24 24" width="26" height="26" fill={`#${ic.hex}`} aria-hidden><path d={ic.path} /></svg>{n}</span>)}</div></div>
      <section id="work" className="w" style={{ paddingBottom: 0 }}>
        <Reveal><h2>My work.<br />My digital craft.</h2><p className="mu" style={{ marginTop: 16 }}>Five live websites I built.</p></Reveal>
        {big.map((p, i) => <article key={p.n} className={`pj-big ${i % 2 ? 'rev' : ''}`}>
          <Reveal><div className="txt"><span className="tag">FEATURED PROJECT</span><h3>{p.n.toUpperCase()}</h3><p className="mu">{p.cat}</p>
            <p style={{ margin: '16px 0', maxWidth: 480 }}>{p.d}</p><div className="cs">{p.pts?.map(t => <span key={t}>— {t}</span>)}</div>
            <a className="fill" href={p.url} target="_blank" rel="noopener noreferrer" onMouseEnter={hover} onClick={click}>{p.cta}</a><ProjectReviews list={reviews.filter(r => String(r.project_id) === p.s)} /></div></Reveal>
          <Reveal d={.15}><Mock p={p} open={setModal} /></Reveal></article>)}
        <div className="small">{small.map((p, i) => <Reveal key={p.n} d={i * .1}><div><Mock p={p} open={setModal} /><h3>{p.n}</h3><span className="tag">{p.cat}</span><p>{p.d}</p>
          <a className="ac" href={p.url} target="_blank" rel="noopener noreferrer" onMouseEnter={hover} onClick={click}>{p.cta}</a><ProjectReviews list={reviews.filter(r => String(r.project_id) === p.s)} /></div></Reveal>)}</div>
      </section>

      <StatsStrip n={projects.length} reviews={reviews} />
      <Coastal go={go} />
      <section id="services" className="w">
        <Reveal><h2>From ideas<br />to digital reality.</h2></Reveal>
        <div className="sv">{SERVICES.map(([t, d], i) => <button key={t} aria-expanded={open === i} onMouseEnter={hover} onClick={() => { setOpen(open === i ? null : i); click() }}>
          <h3>{t}</h3><AnimatePresence initial={false}>{open === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{d}</motion.p>}</AnimatePresence></button>)}</div>
      </section>

      <Industries go={go} />
      <WhyUs />
      <GenAI />
      <Included />
      <Planner />
      <CtaBand />
      <section id="about" className="w">
        <Reveal><h2>Sampath Devadiga</h2><p className="mu" style={{ marginTop: 12 }}>Developer & Founder of CreavixWorld</p></Reveal>
        <div className="ab"><Reveal><p>I’m Sampath. I build websites and web apps, and CreavixWorld is the name I do it under.</p>
          <p>My recent work includes a financial services website, a restaurant, a temple and a student ERP. Every site starts with a conversation about what the business actually needs.</p>
          <p>If you’re thinking about a website, message me on WhatsApp and tell me about it. I reply myself.</p>
          <div className="ab-card"><Logo h={64} /><div><b>Have a project in mind?</b><span>Tell me about your business and I’ll suggest where to start.</span></div><button className="fill" onClick={openWA}>WHATSAPP ↗</button></div></Reveal>
          <Reveal d={.1}><FounderCard /><div className="st" style={{ marginTop: 32 }}>{STACK.map(s => <span key={s}>{s}</span>)}</div><Socials btn /></Reveal></div>
        <div className="pr" ref={prRef}>{STEPS.map(([t, d], i) => <div key={t}><span className="tag">0{i + 1}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>

      <Showcase />
      <Reviews list={reviews} projects={projects} />
      <FAQ />
      <section id="contact" className="w ct">
        <div className="ct-l"><Reveal><h2>Let’s build<br />something<br /><span className="ac">amazing.</span></h2><p className="d" style={{ marginTop: 24, fontSize: 20 }}>LET’S DISCUSS YOUR WEBSITE PROJECT.</p><Socials btn /></Reveal>
          <Reveal d={.1}><div className="ct-card"><Logo h={64} /><ul><li>I reply personally, not an agency inbox</li><li>Share your idea. We confirm scope and price together</li><li>Prefer chat? WhatsApp me any time</li></ul></div></Reveal></div>
        <form ref={formRef} onSubmit={submit} noValidate aria-label="Contact form">
          <input type="hidden" name="_subject" value="New CreavixWorld enquiry" />
          {field('name', 'Name')}{field('email', 'Email', { type: 'email' })}{field('business', 'Business name')}
          <label>Project type<select name="type"><option>Business website</option><option>Full-stack web app</option><option>E-commerce</option><option>Redesign</option><option>Other</option></select></label>
          <label className="f">Budget range<select name="budget"><option>Not sure yet</option><option>Under ₹25,000</option><option>₹25,000 – ₹75,000</option><option>₹75,000+</option></select></label>
          <label className="f">Gender (optional)<select name="gender" defaultValue=""><option value="">Select (optional)</option><option>Male</option><option>Female</option><option>Other</option><option>Prefer not to say</option></select></label>
          <label className="f">Message<textarea name="message" rows={5} aria-invalid={!!errs.message} />{errs.message && <span className="er" role="alert">{errs.message}</span>}<ValidationError field="message" errors={fs.errors} className="er" /></label>
          <div className="f" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button className="fill" disabled={fs.submitting} onMouseEnter={hover}>{fs.submitting ? 'SENDING…' : 'SEND PROJECT INQUIRY'}</button>
            <button type="button" className="ghost wa" onClick={openWA}><Brand i={siWhatsapp} /> CONTACT VIA WHATSAPP</button></div>
          <AnimatePresence>{fs.succeeded && <motion.div className="msg ac" role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>Message sent. I’ll reply by email.</motion.div>}
            {(st.s === 'err' || !!fs.errors) && <motion.div className="msg er" role="alert" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{st.s === 'err' ? st.m : 'Message could not be sent. Check the fields and try again.'}</motion.div>}</AnimatePresence>
        </form>
      </section>
    </main>

    <footer className="ft"><div className="ft-bg" aria-hidden><i /><i /></div>
      <div className="w ft-in">
        <div className="ft-top">
          <div className="ft-cta"><span className="tag">AVAILABLE FOR PROJECTS</span><h3>Have a website in mind?<br /><span className="ac">Let’s build it.</span></h3>
            <p>Building digital experiences for ambitious businesses.</p>
            <p className="ft-area"><MapPin size={15} /> Serving Kundapura · Udupi · Mangaluru and all of coastal Karnataka</p>
            <button className="fill" onClick={openWA}>LET’S DISCUSS YOUR WEBSITE PROJECT ↗</button><Socials /></div>
          <div className="ft-cols">
            <div><h4>EXPLORE</h4>{NAV.map(i => <a key={i} href={'#' + i} onClick={e => { e.preventDefault(); go(i) }}>{i[0].toUpperCase() + i.slice(1)}</a>)}</div>
            <div><h4>SERVICES</h4>{SERVICES.map(([t]) => <a key={t} href="#services" onClick={e => { e.preventDefault(); go('services') }}>{t}</a>)}</div>
            <div><h4>CONNECT</h4>
              <a href="https://www.instagram.com/creavixworld/" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href={GH} target="_blank" rel="noopener noreferrer">GitHub</a>
              <button onClick={openWA}>WhatsApp</button></div>
          </div>
        </div>
        <div className="ft-big" aria-hidden>CREAVIXWORLD®</div>
        <div className="ft-bot"><Logo h={40} /><p>© {new Date().getFullYear()} CreavixWorld. Crafted & Powered by Creavix World.</p>
          <button className="ft-up" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button></div>
      </div></footer>
  </>
}