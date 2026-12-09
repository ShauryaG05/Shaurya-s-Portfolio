import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react'
import { content as c } from './content'
import { Avatar } from './components/Avatar'
import { TextFlowSection } from './components/TextFlowSection'
import { ProjectOverlay } from './components/ProjectOverlay'
import { ExperienceStory } from './components/experience/ExperienceStory'
import { ContactSection } from './components/ContactSection'

const ease = [0.2, 0, 0, 1]
// pill: 40px min hit area, press scale 0.96
const pill = 'inline-flex h-10 items-center gap-2 rounded-full bg-paper px-4 text-sm font-medium text-ink shadow-[0_1px_2px_rgba(10,10,10,.12),0_4px_12px_rgba(10,10,10,.1)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper'

const line = { hidden: { opacity: 0, y: 18 }, show: (i) => ({ opacity: 1, y: 0, transition: { delay: 0.25 + i * 0.3, duration: 0.95, ease } }) }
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
  {
    key: 'butter',
    bg: 'repeating-radial-gradient(circle at 84% 18%,transparent 0 14px,rgba(10,10,10,.09) 14px 15.5px),#ffe98a',
    scrim: 'linear-gradient(160deg,rgba(255,248,214,.35) 0%,rgba(255,233,138,.12) 50%,rgba(255,233,138,.82) 100%)',
    glow: 'radial-gradient(240px circle at var(--x,50%) var(--y,50%),rgba(255,255,255,.5),transparent 70%)',
    solid: '#ffe98a',
    dark: false,
  },
  {
    key: 'periwinkle',
    bg: 'repeating-linear-gradient(135deg,transparent 0 14px,rgba(48,102,228,.16) 14px 15.5px),#e6ecfb',
    scrim: 'linear-gradient(160deg,rgba(255,255,255,.55) 0%,rgba(230,236,251,.18) 50%,rgba(230,236,251,.85) 100%)',
    glow: 'radial-gradient(240px circle at var(--x,50%) var(--y,50%),rgba(255,255,255,.65),transparent 70%)',
    solid: '#c9d8fb',
    dark: false,
  },
  {
    key: 'navy',
    bg: 'radial-gradient(rgba(250,250,245,.18) 1.3px,transparent 1.4px) 0 0/16px 16px,#16384f',
    scrim: 'radial-gradient(circle at 82% 16%,rgba(48,102,228,.28),transparent 58%),linear-gradient(180deg,rgba(22,56,79,.15) 0%,rgba(16,42,60,.82) 100%)',
    glow: 'radial-gradient(240px circle at var(--x,50%) var(--y,50%),rgba(250,250,245,.16),transparent 70%)',
    solid: '#16384f',
    dark: true,
  },
]

function ProjectCard({ p, i, onOpen }) {
  const t = themes[i % themes.length]
  const host = new URL(p.url).hostname.replace(/^www\./, '')
  const stackPreview = p.cardStack ?? p.stack.flatMap((g) => g.items).slice(0, 4)
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`) }
  return (
    <motion.li initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: i * 0.1, duration: 0.5, ease }}>
      <button type="button" aria-haspopup="dialog" onClick={(e) => onOpen(i, e)} onPointerMove={move} aria-label={`Open ${p.name}`}
        className={`card group relative flex min-h-[296px] sm:min-h-[316px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] p-5 sm:p-6 text-left ring-1 shadow-[0_1px_2px_rgba(10,10,10,.08),0_10px_28px_rgba(10,10,10,.1)] transition-[transform,box-shadow,opacity] duration-300 hover:-translate-y-1.5 hover:shadow-[0_4px_10px_rgba(10,10,10,.1),0_18px_40px_rgba(10,10,10,.16)] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure ${t.dark ? 'text-paper ring-paper/15' : 'text-ink ring-ink/10'}`}>
        <div aria-hidden className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" style={{ background: t.bg }} />
        <div aria-hidden className="absolute inset-0" style={{ background: t.scrim }} />
        <div aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: t.glow }} />

        <div className="relative flex w-full items-center justify-between gap-2">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold ring-1 backdrop-blur-xs ${t.dark ? 'bg-paper/12 text-paper ring-paper/15' : 'bg-paper/70 text-ink ring-ink/10'}`}>
            <span>0{i + 1}</span>
            <span className="opacity-40">/</span>
            <span className="truncate">{p.category}</span>
          </span>
        </div>

        <div className="relative my-5 space-y-3">
          <div>
            <h3 className="text-[1.65rem] leading-tight font-bold tracking-[-0.03em] sm:text-[1.85rem]">{p.name}</h3>
            <p className={`mt-2 line-clamp-2 text-[13px] leading-relaxed ${t.dark ? 'text-paper/80' : 'text-ink/75'}`}>
              {p.tagline}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {stackPreview.map((tech) => (
              <span
                key={tech}
                className={`rounded-md px-2 py-0.5 text-[11px] font-medium ring-1 ${
                  t.dark
                    ? 'bg-paper/10 text-paper/85 ring-paper/15'
                    : 'bg-paper/65 text-ink/80 ring-ink/10'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className={`relative flex w-full items-center justify-between gap-3 border-t pt-3.5 ${t.dark ? 'border-paper/15' : 'border-ink/10'}`}>
          <div className="min-w-0">
            <p className={`truncate font-mono text-[11px] font-medium ${t.dark ? 'text-paper/65' : 'text-ink/65'}`}>{host}</p>
          </div>
          <span className={`inline-flex items-center gap-1.5 rounded-full py-1.5 pr-2 pl-3 text-[11px] font-semibold transition-colors duration-300 ${
            t.dark
              ? 'bg-paper text-ink group-hover:bg-butter'
              : 'bg-ink text-paper group-hover:bg-azure'
          }`}>
            <span>View</span>
            <ArrowUpRight size={14} weight="bold" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </button>
    </motion.li>
  )
}

function Work() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(null)
  const [trackWidth, setTrackWidth] = useState(820)
  const workRef = useRef(null), trackRef = useRef(null), trig = useRef(null)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const sync = () => setTrackWidth(el.clientWidth)
    sync()
    const ro = new ResizeObserver(sync)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { scrollYProgress } = useScroll({
    target: workRef,
    offset: ['start 0.9', 'start 0.2'],
  })

  const avatarW = trackWidth < 520 ? 156 : 210
  const avatarX = useTransform(scrollYProgress, [0, 1], [trackWidth + 24, 28])
  const avatarY = useTransform(scrollYProgress, [0, 1], [-56, 0])
  const avatarOpacity = useTransform(scrollYProgress, [0, 0.22], [0, 1])
  const avatarRotate = useTransform(scrollYProgress, [0, 0.5, 1], [5, -3, 0])

  const launch = (i, e) => {
    trig.current = e.currentTarget
    const r = e.currentTarget.getBoundingClientRect()
    setOpen({ i, x: r.left + r.width / 2, y: r.top + r.height / 2 })
  }
  const selectProject = useCallback((i) => { setOpen((prev) => (prev ? { ...prev, i } : prev)) }, [])
  const close = useCallback(() => { setOpen(null); trig.current?.focus() }, [])

  return (
    <>
      <section ref={workRef} id="work" aria-labelledby="work-heading" className="rounded-[28px] bg-paper p-6 [overflow-x:clip] sm:p-10">
        <h2 id="work-heading" className="sr-only">Selected work</h2>
        <div>
          {/* Traveling avatar guide entering from right-to-left while descending over project tiles */}
          <div ref={trackRef} className="relative mb-4 pt-6 [overflow-x:clip]">
            <motion.div
              style={
                reduce
                  ? { width: `${avatarW}px` }
                  : { x: avatarX, y: avatarY, opacity: avatarOpacity, rotate: avatarRotate, width: `${avatarW}px` }
              }
              className="flex flex-col items-center will-change-transform"
            >
              <div className="relative mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5 text-xs font-semibold text-ink shadow-[0_2px_8px_rgba(10,10,10,.14),0_6px_18px_rgba(10,10,10,.1)]">
                <span className="whitespace-nowrap">Here are the projects I’ve built</span>
                <ArrowDown size={13} weight="bold" className="shrink-0 text-azure" />
                <span aria-hidden className="absolute -bottom-1 left-1/2 size-2.5 -translate-x-1/2 rotate-45 bg-paper" />
              </div>
              <img
                src="/avatar.png"
                alt="Shaurya Gupta pointing to built projects"
                draggable={false}
                className="w-full select-none"
              />
            </motion.div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-3 [&:hover_.card:not(:hover)]:opacity-50">
            {c.projects.map((p, i) => <ProjectCard key={p.name} p={p} i={i} onOpen={launch} />)}
          </ul>
        </div>
      </section>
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
      <TextFlowSection />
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
      <ExperienceStory />
      <ContactSection content={c} />
    </div>
  )
}
