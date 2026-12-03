import { useCallback, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue } from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { content as c } from './content'
import { Avatar } from './components/Avatar'
import { ProjectOverlay } from './components/ProjectOverlay'
import { ContactSection } from './components/ContactSection'

const ease = [0.2, 0, 0, 1]
// pill: 40px min hit area, press scale 0.96
const pill = 'inline-flex h-10 items-center gap-2 rounded-full bg-paper px-4 text-sm font-medium text-ink shadow-[0_1px_2px_rgba(10,10,10,.12),0_4px_12px_rgba(10,10,10,.1)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper'

const line = { hidden: { opacity: 0, y: 18 }, show: (i) => ({ opacity: 1, y: 0, transition: { delay: 0.15 + i * 0.1, duration: 0.55, ease } }) }
const heroMsgs = [{ text: 'Hey,What’s up!', wave: true }, { text: 'I’m Shaurya Gupta' }]

function Hero() {
  const mx = useMotionValue(0), my = useMotionValue(0)
  const onMove = (e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set(((e.clientX - r.left) / r.width) * 2 - 1); my.set(((e.clientY - r.top) / r.height) * 2 - 1) }
  return (
    <section onPointerMove={onMove} className="relative h-[clamp(580px,calc(100svh-2rem),820px)] overflow-hidden rounded-[28px] bg-azure p-6 text-paper sm:p-10">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" style={{ backgroundImage: 'repeating-linear-gradient(90deg,rgba(255,255,255,.12) 0 1px,transparent 1px 8.333%)' }}>
        <div className="sweep absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>
      <div className="relative z-20 flex items-start justify-between">
        <p className="text-base font-semibold tracking-tight">{c.name}</p>
        <a href={`mailto:${c.email}`} className={pill}>Get in touch</a>
      </div>
      <Avatar messages={heroMsgs} mx={mx} my={my} name={c.name} className="absolute bottom-0 right-0 w-[62%] max-w-[460px] sm:right-6 sm:w-[44%]" />
      <h1 className="absolute bottom-6 left-6 z-10 text-[clamp(2.25rem,5.6vw,4.75rem)] leading-[1.02] tracking-[-0.04em] sm:bottom-10 sm:left-10">
        {c.roles.map((r, i) => <motion.span key={r} custom={i} variants={line} initial="hidden" animate="show" className={`block ${i < 2 ? 'font-bold' : 'font-light'}`}>{r}</motion.span>)}
      </h1>
    </section>
  )
}

const Section = ({ id, title, aside, className = '', children }) => (
  <section id={id} className={`rounded-[28px] p-6 sm:p-10 ${className}`}>
    <div className="grid gap-6 md:grid-cols-[160px_1fr] md:gap-10">
      <div><h2 className="text-sm font-semibold tracking-tight opacity-60">{title}</h2>{aside}</div>
      <div>{children}</div>
    </div>
  </section>
)

const themes = [
  { key: 'butter', bg: 'repeating-radial-gradient(circle at 78% 22%,transparent 0 14px,rgba(10,10,10,.14) 14px 16px),#ffe98a', solid: '#ffe98a', dark: false },
  { key: 'periwinkle', bg: 'repeating-linear-gradient(135deg,transparent 0 14px,rgba(48,102,228,.35) 14px 16px),#e6ecfb', solid: '#c9d8fb', dark: false },
  { key: 'navy', bg: 'radial-gradient(rgba(250,250,245,.3) 1.5px,transparent 1.6px) 0 0/16px 16px,#16384f', solid: '#16384f', dark: true },
]

function ProjectCard({ p, i, onOpen }) {
  const t = themes[i % themes.length]
  const host = new URL(p.url).hostname.replace(/^www\./, '')
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`) }
  return (
    <motion.li initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: i * 0.1, duration: 0.5, ease }}>
      <button type="button" aria-haspopup="dialog" onClick={(e) => onOpen(i, e)} onPointerMove={move} aria-label={`Open ${p.name}`}
        className={`card group relative flex aspect-[4/5] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-5 text-left shadow-[0_1px_2px_rgba(10,10,10,.1),0_12px_32px_rgba(10,10,10,.12)] transition-[transform,box-shadow,opacity] duration-300 hover:-translate-y-1 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure ${t.dark ? 'text-paper' : 'text-ink'}`}>
        <div aria-hidden className="absolute inset-0 transition-transform duration-700 group-hover:scale-110" style={{ background: t.bg }} />
        <div aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: 'radial-gradient(220px circle at var(--x,50%) var(--y,50%),rgba(255,255,255,.4),transparent 70%)' }} />
        <div className="relative flex w-full items-center justify-between gap-2">
          <span className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold backdrop-blur-xs ${t.dark ? 'bg-paper/12 text-paper' : 'bg-ink/[0.07] text-ink'}`}>
            0{i + 1} · {p.category}
          </span>
        </div>
        <div className="relative flex w-full items-end justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-2xl font-bold tracking-[-0.03em]">{p.name}</h3>
            <p className="mt-0.5 truncate text-xs font-medium opacity-70">{host}</p>
          </div>
          <span className={`grid size-10 shrink-0 place-items-center rounded-full ${t.dark ? 'bg-paper text-ink' : 'bg-ink text-paper'}`}>
            <ArrowUpRight size={18} weight="bold" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </button>
    </motion.li>
  )
}

function Work() {
  const [open, setOpen] = useState(null)
  const badge = useRef(null), trig = useRef(null)
  const launch = (i, e) => { trig.current = e.currentTarget; const r = badge.current.getBoundingClientRect(); setOpen({ i, x: r.left + r.width / 2, y: r.top + r.height / 2 }) }
  const selectProject = useCallback((i) => { setOpen((prev) => (prev ? { ...prev, i } : prev)) }, [])
  const close = useCallback(() => { setOpen(null); trig.current?.focus() }, [])
  const aside = (
    <div ref={badge} aria-hidden className="mt-4 size-14 overflow-hidden rounded-full bg-paper shadow-[0_1px_2px_rgba(10,10,10,.15),0_6px_16px_rgba(10,10,10,.14)]">
      <img src="/avatar.png" alt="" className="size-full origin-[50%_22%] scale-[1.9] object-cover object-[50%_10%]" />
    </div>
  )
  return (
    <>
      <Section id="work" title="Selected work" aside={aside} className="bg-paper">
        <ul className="grid gap-3 sm:grid-cols-3 [&:hover_.card:not(:hover)]:opacity-50">{c.projects.map((p, i) => <ProjectCard key={p.name} p={p} i={i} onOpen={launch} />)}</ul>
      </Section>
      <AnimatePresence>
        {open && (
          <ProjectOverlay
            key="project-overlay"
            projects={c.projects}
            index={open.i}
            theme={themes[open.i % themes.length]}
            origin={open}
            ownerName={c.name}
            onSelectProject={selectProject}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </>
  )
}

export default function App() {
  return (
    <div className="flex flex-col gap-3 p-3 sm:p-4">
      <Hero />
      <Work />
      <Section id="tech" title="Technology" className="bg-[#eef1f8]">
        <div>{c.techGroups.map((g) => (
          <div key={g.title} className="grid gap-3 py-5 shadow-[inset_0_1px_0_rgba(10,10,10,.08)] first:pt-0 first:shadow-none last:pb-0 sm:grid-cols-[150px_1fr] sm:gap-6">
            <h3 className="pt-2.5 text-sm font-semibold tracking-tight">{g.title}</h3>
            <ul className="flex flex-wrap gap-2">{g.items.map((t, i) => (
              <motion.li key={t} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: i * 0.04, duration: 0.35, ease }}
                className="inline-flex h-10 items-center rounded-full bg-paper px-4 text-sm font-medium shadow-[0_1px_2px_rgba(10,10,10,.1)] transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-azure hover:text-paper">{t}</motion.li>))}
            </ul>
          </div>))}
        </div>
      </Section>
      <Section id="experience" title="Experience" className="bg-navy text-paper">
        <ul>{c.experience.map(e => (
          <li key={e.role} className="py-5 shadow-[inset_0_1px_0_rgba(250,250,245,.18)] first:pt-0 first:shadow-none">
            <p className="text-xl font-semibold tracking-tight sm:text-2xl">{e.role}</p>
            <p className="mt-1 text-base opacity-70">{e.org || e.description}</p>
          </li>))}
        </ul>
      </Section>
      <ContactSection content={c} />
    </div>
  )
}
