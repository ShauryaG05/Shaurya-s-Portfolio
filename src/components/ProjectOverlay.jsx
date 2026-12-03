import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, GithubLogo, Globe, X } from '@phosphor-icons/react'
import { Avatar } from './Avatar'

const ext = { target: '_blank', rel: 'noopener noreferrer' }
const ease = [0.2, 0, 0, 1]
const circ = [0.7, 0, 0.2, 1]

const themeTokens = {
  butter: {
    header: 'bg-[#ffe98a]/85 border-ink/12',
    surface: 'bg-[#fff7cf]/75 border-ink/12',
    surfaceMuted: 'bg-ink/[0.045] border-ink/10',
    badge: 'bg-ink/[0.07] text-ink',
    closeBtn: 'bg-ink text-paper hover:bg-ink/85',
    dock: 'bg-ink text-paper border-paper/15',
    dockPrimary: 'bg-butter text-ink hover:bg-[#fff2ad]',
    dockSecondary: 'bg-paper/12 text-paper hover:bg-paper/20',
    primaryBtn: 'bg-ink text-paper hover:bg-ink/90',
    secondaryBtn: 'bg-ink/[0.07] text-ink border border-ink/15 hover:bg-ink/[0.12]',
    progress: 'bg-ink',
    accent: 'text-ink/70',
  },
  periwinkle: {
    header: 'bg-[#c9d8fb]/85 border-ink/12',
    surface: 'bg-paper/75 border-ink/10',
    surfaceMuted: 'bg-ink/[0.04] border-ink/10',
    badge: 'bg-azure/12 text-azure',
    closeBtn: 'bg-ink text-paper hover:bg-ink/85',
    dock: 'bg-ink text-paper border-paper/15',
    dockPrimary: 'bg-azure text-paper hover:bg-[#2557cf]',
    dockSecondary: 'bg-paper/12 text-paper hover:bg-paper/20',
    primaryBtn: 'bg-azure text-paper hover:bg-[#2557cf]',
    secondaryBtn: 'bg-paper/70 text-ink border border-ink/12 hover:bg-paper',
    progress: 'bg-azure',
    accent: 'text-azure',
  },
  navy: {
    header: 'bg-[#16384f]/88 border-paper/12',
    surface: 'bg-paper/[0.06] border-paper/14',
    surfaceMuted: 'bg-paper/[0.04] border-paper/10',
    badge: 'bg-paper/12 text-paper',
    closeBtn: 'bg-paper text-ink hover:bg-paper/90',
    dock: 'bg-paper text-ink border-ink/10',
    dockPrimary: 'bg-azure text-paper hover:bg-[#2557cf]',
    dockSecondary: 'bg-ink/[0.07] text-ink hover:bg-ink/[0.12]',
    primaryBtn: 'bg-paper text-ink hover:bg-paper/90',
    secondaryBtn: 'bg-paper/[0.08] text-paper border border-paper/18 hover:bg-paper/[0.14]',
    progress: 'bg-[#8cb4ff]',
    accent: 'text-[#8cb4ff]',
  },
}

function SectionHeading({ index, title, subtitle, accentClass }) {
  return (
    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
      <div className="flex items-baseline gap-3">
        <span className={`font-mono text-xs font-semibold tracking-wider ${accentClass}`}>{index}</span>
        <h3 className="text-xl font-bold tracking-[-0.03em] sm:text-2xl">{title}</h3>
      </div>
      {subtitle && <p className="text-xs font-medium opacity-60 sm:text-sm">{subtitle}</p>}
    </div>
  )
}

export function ProjectOverlay({ projects, index, theme, origin, ownerName, onSelectProject, onClose }) {
  const p = projects[index]
  const total = projects.length
  const prevIndex = (index - 1 + total) % total
  const nextIndex = (index + 1) % total

  const reduce = useReducedMotion()
  const scrollRef = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rawProgress = useMotionValue(0)
  const smoothProgress = useSpring(rawProgress, { stiffness: 220, damping: 30, restDelta: 0.001 })
  const [scrolled, setScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(false)

  const host = useMemo(() => new URL(p.url).hostname.replace(/^www\./, ''), [p.url])
  const tokens = themeTokens[theme.key] || themeTokens.periwinkle
  const msgs = useMemo(
    () => [
      { text: `This is ${p.name}.`, wave: true },
      { text: 'Scroll down to launch it live ↓' },
    ],
    [p.name]
  )

  const R = typeof window !== 'undefined' ? Math.hypot(window.innerWidth, window.innerHeight) : 2000
  const from = `circle(28px at ${origin.x}px ${origin.y}px)`
  const to = `circle(${R}px at ${origin.x}px ${origin.y}px)`

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: 0, behavior: 'auto' })
    rawProgress.set(0)
    setScrolled(false)
    setPastHero(false)
  }, [index, rawProgress])

  const handleScroll = (e) => {
    const el = e.currentTarget
    const top = el.scrollTop
    const max = Math.max(1, el.scrollHeight - el.clientHeight)
    rawProgress.set(Math.min(1, Math.max(0, top / max)))
    setScrolled(top > 72)
    setPastHero(top > 180)
  }

  const onMove = (e) => {
    mx.set((e.clientX / window.innerWidth) * 2 - 1)
    my.set((e.clientY / window.innerHeight) * 2 - 1)
  }

  const rise = (d) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 18 },
    animate: reduce ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: { delay: d, duration: 0.45, ease },
  })

  return (
    <motion.div
      ref={scrollRef}
      onScroll={handleScroll}
      onPointerMove={onMove}
      role="dialog"
      aria-modal="true"
      aria-label={`${p.name} project details`}
      className={`fixed inset-0 z-50 overflow-y-auto overscroll-contain transition-colors duration-500 ${theme.dark ? 'text-paper' : 'text-ink'}`}
      style={{ background: theme.solid }}
      initial={reduce ? { opacity: 0 } : { clipPath: from }}
      animate={reduce ? { opacity: 1 } : { clipPath: to }}
      exit={reduce ? { opacity: 0 } : { clipPath: from, transition: { duration: 0.48, ease: circ } }}
      transition={{ duration: 0.65, ease: circ }}
    >
      {/* Sticky Top Header */}
      <header
        className={`sticky top-0 z-30 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled ? `${tokens.header} border-b backdrop-blur-md` : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <span className={`rounded-full px-3 py-1 font-mono text-xs font-semibold tabular-nums ${tokens.badge}`}>
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span className="hidden truncate text-xs font-medium opacity-70 sm:inline">{p.category}</span>
            <AnimatePresence>
              {pastHero && (
                <motion.span
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.2 }}
                  className="truncate text-sm font-bold tracking-tight"
                >
                  · {p.name}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2.5">
            <AnimatePresence>
              {scrolled && (
                <motion.a
                  href={p.url}
                  {...ext}
                  initial={{ opacity: 0, scale: 0.94, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -4 }}
                  transition={{ duration: 0.22, ease }}
                  className={`hidden h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.96] sm:inline-flex ${tokens.primaryBtn}`}
                >
                  <Globe size={14} weight="bold" />
                  <span>{host}</span>
                  <ArrowUpRight size={13} weight="bold" />
                </motion.a>
              )}
            </AnimatePresence>
            <span className="hidden font-mono text-[11px] uppercase tracking-wider opacity-45 md:inline">Esc</span>
            <button
              type="button"
              autoFocus
              onClick={onClose}
              aria-label="Close project"
              className={`grid size-10 cursor-pointer place-items-center rounded-full shadow-[0_2px_10px_rgba(10,10,10,.16)] transition-transform duration-200 hover:scale-105 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure ${tokens.closeBtn}`}
            >
              <X size={18} weight="bold" />
            </button>
          </div>
        </div>
        {/* Scroll Progress Hairline */}
        <motion.div
          aria-hidden
          className={`h-[2px] origin-left ${tokens.progress} ${scrolled ? 'opacity-80' : 'opacity-0'} transition-opacity duration-300`}
          style={{ scaleX: smoothProgress }}
        />
      </header>

      {/* Main Project Dossier */}
      <motion.main
        key={p.name}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease }}
        className="mx-auto max-w-[1160px] px-5 pb-32 pt-4 sm:px-10 sm:pt-8"
      >
        {/* Hero Overview */}
        <section className="grid items-end gap-8 lg:grid-cols-[1fr_290px]">
          <div>
            <motion.p {...rise(0.26)} className={`font-mono text-xs font-semibold uppercase tracking-[0.12em] ${tokens.accent}`}>
              Case Study · {p.category}
            </motion.p>
            <motion.h2
              {...rise(0.32)}
              className="mt-3 text-[clamp(2.5rem,6.8vw,5.25rem)] font-bold leading-[0.96] tracking-[-0.045em]"
            >
              {p.name}
            </motion.h2>
            <motion.p {...rise(0.38)} className="mt-4 max-w-2xl text-lg font-medium leading-snug tracking-tight opacity-90 sm:text-xl">
              {p.tagline}
            </motion.p>
            <motion.p {...rise(0.44)} className="mt-4 max-w-2xl text-sm leading-relaxed opacity-75 sm:text-base">
              {p.summary}
            </motion.p>

            {/* Key Specifications Strip */}
            <motion.dl
              {...rise(0.5)}
              className={`mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border sm:grid-cols-4 ${tokens.surface}`}
            >
              {p.specs.map((spec, i) => (
                <div
                  key={spec.label}
                  className={`p-4 ${i > 0 ? 'border-t sm:border-l sm:border-t-0' : ''} ${
                    theme.dark ? 'border-paper/10' : 'border-ink/10'
                  }`}
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider opacity-55">{spec.label}</dt>
                  <dd className="mt-1 text-sm font-semibold tracking-tight">{spec.value}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Interactive Companion */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.6, ease }}
            className={`relative hidden min-h-[280px] overflow-hidden rounded-3xl border lg:block ${tokens.surfaceMuted}`}
            style={{ backgroundImage: theme.bg }}
          >
            <Avatar
              messages={msgs}
              mx={mx}
              my={my}
              name={ownerName}
              className="absolute bottom-0 right-2 w-[88%]"
              bubbleClassName="!text-xs sm:!text-xs !px-3 !py-2"
            />
          </motion.div>
        </section>

        {/* Scroll Discovery Cue */}
        <motion.div
          {...rise(0.56)}
          className={`mt-8 flex items-center justify-between border-y py-3 text-xs font-medium ${
            theme.dark ? 'border-paper/12' : 'border-ink/12'
          }`}
        >
          <span className="flex items-center gap-2 opacity-70">
            <motion.span
              animate={reduce ? {} : { y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown size={14} weight="bold" />
            </motion.span>
            Scroll to explore system architecture and surface the live site link
          </span>
          <span className="hidden font-mono opacity-55 sm:inline">{host}</span>
        </motion.div>

        {/* 01 · System Architecture */}
        <motion.section {...rise(0.6)} className="mt-12 sm:mt-14">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-3">
              <span className={`font-mono text-xs font-semibold tracking-wider ${tokens.accent}`}>01</span>
              <h3 className="text-xl font-bold tracking-[-0.03em] sm:text-2xl">System Architecture</h3>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-xs font-medium opacity-60 sm:text-sm">Component boundaries & request flow</p>
              {p.docsUrl && (
                <a
                  href={p.docsUrl}
                  {...ext}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-transform duration-200 hover:-translate-y-0.5 ${tokens.secondaryBtn}`}
                >
                  <span>System Diagram</span>
                  <ArrowUpRight size={13} weight="bold" />
                </a>
              )}
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {p.architecture.map((node, idx) => (
              <div key={node.layer} className="relative flex flex-col">
                <div className={`flex h-full flex-col justify-between rounded-2xl border p-5 ${tokens.surface}`}>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold ${tokens.badge}`}>
                        {node.layer}
                      </span>
                      <span className="font-mono text-[11px] opacity-55">Stage 0{idx + 1}</span>
                    </div>
                    <h4 className="mt-4 text-lg font-bold tracking-tight">{node.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed opacity-75">{node.detail}</p>
                  </div>
                  <p className={`mt-5 border-t pt-3 font-mono text-xs font-medium opacity-70 ${theme.dark ? 'border-paper/10' : 'border-ink/10'}`}>
                    {node.protocol}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 02 · Engineering Highlights */}
        <section className="mt-12 sm:mt-16">
          <SectionHeading
            index="02"
            title="Engineering Highlights"
            subtitle="Core capabilities & design choices"
            accentClass={tokens.accent}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {p.highlights.map((item, idx) => (
              <div key={item.title} className={`rounded-2xl border p-5 transition-transform duration-200 hover:-translate-y-0.5 ${tokens.surface}`}>
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs font-semibold ${tokens.accent}`}>0{idx + 1}</span>
                </div>
                <h4 className="mt-2.5 text-base font-bold tracking-tight sm:text-lg">{item.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed opacity-75">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 03 · Technical Stack */}
        <section className="mt-12 sm:mt-16">
          <SectionHeading
            index="03"
            title="Technology Stack"
            subtitle="Verified runtime & library footprint"
            accentClass={tokens.accent}
          />
          <div className={`divide-y rounded-2xl border ${tokens.surface} ${theme.dark ? 'divide-paper/10' : 'divide-ink/10'}`}>
            {p.stack.map((group) => (
              <div key={group.group} className="grid gap-3 p-5 sm:grid-cols-[180px_1fr] sm:items-center">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider opacity-65">{group.group}</h4>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className={`inline-flex h-8 items-center rounded-full px-3.5 text-xs font-semibold tracking-tight ${tokens.badge}`}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 04 · Live Deployment & Navigation */}
        <section className="mt-12 sm:mt-16">
          <div
            className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 ${tokens.surface}`}
            style={{ backgroundImage: theme.bg }}
          >
            <div className={`relative z-10 flex flex-col justify-between gap-6 rounded-2xl border p-6 backdrop-blur-md sm:flex-row sm:items-center ${tokens.surface}`}>
              <div className="min-w-0">
                <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider opacity-70">
                  <span className="inline-block size-2 rounded-full bg-emerald-500" />
                  Live Production Deployment
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Explore {p.name}</h3>
                <p className="mt-1 truncate font-mono text-xs opacity-65 sm:text-sm">{p.url}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={p.url}
                  {...ext}
                  className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold shadow-[0_4px_14px_rgba(10,10,10,.15)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.96] ${tokens.primaryBtn}`}
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight size={16} weight="bold" />
                </a>
                {p.docsUrl && (
                  <a
                    href={p.docsUrl}
                    {...ext}
                    className={`inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.96] ${tokens.secondaryBtn}`}
                  >
                    <span>System Diagram</span>
                    <ArrowUpRight size={15} weight="bold" />
                  </a>
                )}
                {p.repoUrl && (
                  <a
                    href={p.repoUrl}
                    {...ext}
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-[#363d45] bg-[#24292f] px-4 text-sm font-semibold text-paper shadow-[0_4px_14px_rgba(10,10,10,.15)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#2f363d] active:scale-[0.96]"
                  >
                    <GithubLogo size={17} weight="bold" />
                    <span>Source</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Project Switcher */}
          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelectProject(prevIndex)}
              className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold transition-transform duration-200 hover:-translate-x-0.5 active:scale-[0.97] sm:text-sm ${tokens.secondaryBtn}`}
            >
              <ArrowLeft size={15} weight="bold" />
              <span>{projects[prevIndex].name}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextIndex)}
              className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold transition-transform duration-200 hover:translate-x-0.5 active:scale-[0.97] sm:text-sm ${tokens.secondaryBtn}`}
            >
              <span>{projects[nextIndex].name}</span>
              <ArrowRight size={15} weight="bold" />
            </button>
          </div>
        </section>
      </motion.main>

      {/* Scroll-Triggered Floating Navigation Dock */}
      <AnimatePresence>
        {scrolled && (
          <motion.nav
            aria-label="Project site navigation"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 sm:bottom-6"
          >
            <div
              className={`pointer-events-auto flex max-w-full items-center gap-2 rounded-full border p-1.5 pl-4 shadow-[0_12px_36px_rgba(10,10,10,.28)] backdrop-blur-md ${tokens.dock}`}
            >
              <div className="flex min-w-0 items-center gap-2.5 pr-1">
                <span className="size-2 shrink-0 rounded-full bg-emerald-400" aria-hidden />
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-xs font-semibold">{p.name}</p>
                  <p className="hidden truncate font-mono text-[11px] opacity-65 sm:block">{host}</p>
                </div>
              </div>

              {p.repoUrl && (
                <a
                  href={p.repoUrl}
                  {...ext}
                  aria-label={`View ${p.name} source on GitHub`}
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-[#363d45] bg-[#24292f] text-paper transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#2f363d] active:scale-[0.95]"
                >
                  <GithubLogo size={16} weight="bold" />
                </a>
              )}

              <a
                href={p.url}
                {...ext}
                className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.96] sm:text-sm ${tokens.dockPrimary}`}
              >
                <span>Visit Site</span>
                <ArrowUpRight size={15} weight="bold" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
