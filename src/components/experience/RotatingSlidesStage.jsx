import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  useVelocity,
} from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { LetterWall } from '../tech-carousel/LetterWall'
import { InlineChapterAvatar } from './ExperienceAvatar'

function RotatingSlide({ chapter, index, activeIndex, activeFloat, onOpenDetails, children }) {
  const x = useTransform(activeFloat, [index - 1, index, index + 1], ['105%', '0%', '-105%'])
  const rotate = useTransform(activeFloat, [index - 1, index, index + 1], [6, 0, -6])
  const scale = useTransform(activeFloat, [index - 1, index, index + 1], [0.9, 1, 0.9])
  const opacity = useTransform(activeFloat, [index - 1, index, index + 1], [0.22, 1, 0.22])

  const isCurrent = activeIndex === index
  const pillStyle = chapter.dark
    ? 'bg-paper text-ink hover:bg-paper/90 focus-visible:outline-paper'
    : 'bg-ink text-paper hover:bg-ink/90 focus-visible:outline-ink'
  const mutedText = chapter.dark ? 'text-paper/70' : 'text-ink/65'

  return (
    <div
      className={`absolute inset-0 flex items-center justify-center px-4 py-4 sm:px-10 lg:pr-[270px] ${
        isCurrent ? 'pointer-events-auto z-20' : 'pointer-events-none z-10'
      }`}
    >
      <motion.article
        aria-hidden={!isCurrent}
        style={{
          x,
          rotate,
          scale,
          opacity,
          backgroundColor: chapter.bg,
        }}
        className={`flex max-h-[76dvh] w-full max-w-[920px] flex-col justify-between overflow-y-auto rounded-[24px] p-5 shadow-[0_28px_70px_rgba(0,0,0,.6)] sm:p-7 ${
          chapter.dark ? 'text-paper' : 'text-ink'
        }`}
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-2xl">
            <p className={`font-mono text-xs font-semibold tabular-nums ${mutedText}`}>
              {chapter.number} / {chapter.name}
            </p>
            <h3 className="mt-1 text-[clamp(1.45rem,3vw,2.2rem)] font-bold leading-[1.06] tracking-[-0.035em]">
              {chapter.title}
            </h3>
            {chapter.lead && (
              <p className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${chapter.dark ? 'text-paper/85' : 'text-ink/80'}`}>
                {chapter.lead}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenDetails(chapter)}
            className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold shadow-sm transition-transform hover:-translate-y-0.5 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 ${pillStyle}`}
          >
            <span>View details</span>
            <ArrowUpRight size={14} weight="bold" />
          </button>
        </div>

        {/* Slide Content */}
        <div className="mt-4 flex flex-col justify-center">{children}</div>

        {/* Mobile inline avatar */}
        <div className="pt-3 lg:hidden">
          <InlineChapterAvatar chapter={chapter} />
        </div>
      </motion.article>
    </div>
  )
}

export function RotatingSlidesStage({
  chapters,
  renderBody,
  onActiveChange,
  onOpenDetails,
}) {
  const reduce = useReducedMotion()
  const runwayRef = useRef(null)
  const [inView, setInView] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollY, scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  })
  const { scrollYProgress: portalProgress } = useScroll({
    target: runwayRef,
    offset: ['start 0.92', 'end 0.45'],
  })
  const scrollVelocity = useVelocity(scrollY)

  // Dimension portal opens right as the stage enters after Intro, and closes into Outro
  const portalClip = useTransform(
    portalProgress,
    [0, 0.18, 0.86, 1],
    [
      'inset(36% 38% 36% 38% round 500px)',
      'inset(0% 0% 0% 0% round 28px)',
      'inset(0% 0% 0% 0% round 28px)',
      'inset(36% 38% 36% 38% round 500px)',
    ]
  )
  const portalScale = useTransform(portalProgress, [0, 0.18, 0.86, 1], [0.8, 1, 1, 0.8])
  const portalRotateX = useTransform(portalProgress, [0, 0.18, 0.86, 1], [9, 0, 0, -9])
  const portalOpacity = useTransform(portalProgress, [0, 0.04, 0.96, 1], [0.25, 1, 1, 0.18])
  const ringOpacity = useTransform(portalProgress, [0, 0.14, 0.22, 0.82, 0.88, 1], [0.9, 0.65, 0, 0, 0.65, 0.9])

  // Dwell smoothly on each of the 4 slides across the pinned stage
  const activeFloat = useTransform(
    scrollYProgress,
    [0.05, 0.29, 0.36, 0.59, 0.66, 0.91],
    [0, 1, 1, 2, 2, 3]
  )

  useMotionValueEvent(activeFloat, 'change', (latest) => {
    const idx = Math.max(0, Math.min(chapters.length - 1, Math.round(latest)))
    setActiveIndex((prev) => {
      if (prev !== idx) onActiveChange?.(chapters[idx].id)
      return idx
    })
  })

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const sync = () => setIsMobile(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const el = runwayRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const jumpToSlide = (idx) => {
    const el = runwayRef.current
    if (!el) return
    const anchors = [0.02, 0.33, 0.63, 0.93]
    const travel = Math.max(1, el.offsetHeight - window.innerHeight)
    const rect = el.getBoundingClientRect()
    window.scrollTo({
      top: window.scrollY + rect.top + travel * (anchors[idx] ?? 0.02),
      behavior: 'smooth',
    })
  }

  if (reduce) {
    return (
      <section className="relative overflow-hidden rounded-[28px] bg-[#08090c] p-5 sm:p-10">
        <LetterWall word="STACK" isMobile={isMobile} scrollVelocity={scrollVelocity} active={false} reduced />
        <div className="relative z-10 mx-auto flex max-w-[1160px] flex-col gap-6">
          {chapters.map((chapter) => (
            <article
              key={chapter.id}
              data-chapter-id={chapter.id}
              style={{ backgroundColor: chapter.bg }}
              className={`rounded-[24px] p-6 sm:p-8 ${chapter.dark ? 'text-paper' : 'text-ink'}`}
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs font-semibold opacity-70">
                    {chapter.number} / {chapter.name}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{chapter.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenDetails(chapter)}
                  className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-sm font-semibold ${
                    chapter.dark ? 'bg-paper text-ink' : 'bg-ink text-paper'
                  }`}
                >
                  <span>View details</span>
                  <ArrowUpRight size={15} weight="bold" />
                </button>
              </div>
              {renderBody(chapter)}
            </article>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section
      ref={runwayRef}
      data-chapter-id={chapters[activeIndex]?.id}
      aria-label="Platform migration slides"
      className="relative min-h-[340dvh] w-full"
    >
      {/* Light paper + grid shell matching Intro & Outro around the expanding/collapsing dark dimension */}
      <div className="sticky top-3 h-[calc(100dvh-1.5rem)] w-full overflow-hidden rounded-[28px] border border-ink/10 bg-paper text-ink sm:top-4 sm:h-[calc(100dvh-2rem)]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg,rgba(10,10,10,.05) 0 1px,transparent 1px 8.333%)',
          }}
        />

        {/* Ambient portal rim glow on the paper shell during entry & exit */}
        <motion.div
          aria-hidden
          style={{ opacity: ringOpacity }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-[34%] w-[24%] rounded-full bg-azure/25 blur-3xl" />
        </motion.div>

        {/* Dark Dimension Portal Chamber */}
        <motion.div
          style={{
            clipPath: portalClip,
            scale: portalScale,
            rotateX: portalRotateX,
            opacity: portalOpacity,
            transformPerspective: 1200,
          }}
          className="relative flex size-full flex-col overflow-hidden rounded-[28px] bg-[#08090c] text-paper will-change-[clip-path,transform,opacity]"
        >
          {/* Background oversized repeating letter wall */}
          <LetterWall
            word="STACK"
            rowsDesktop={5}
            rowsMobile={3}
            isMobile={isMobile}
            baseSpeed={28}
            velocityBoostMax={2.5}
            scrollVelocity={scrollVelocity}
            active={inView}
          />

          {/* Top slide switcher pills */}
          <div className="relative z-30 flex items-center justify-between gap-3 px-5 pt-4 sm:px-8 sm:pt-5">
            <div className="flex flex-wrap items-center gap-1.5">
              {chapters.map((ch, idx) => {
                const active = activeIndex === idx
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToSlide(idx)}
                    className={`h-7 cursor-pointer rounded-full px-3 font-mono text-[11px] font-semibold transition-colors ${
                      active
                        ? 'bg-paper text-ink'
                        : 'border border-paper/20 bg-ink/70 text-paper/75 hover:text-paper'
                    }`}
                  >
                    {ch.number} {ch.name}
                  </button>
                )
              })}
            </div>
            <span className="hidden font-mono text-xs font-semibold tabular-nums text-paper/65 sm:inline">
              {chapters[activeIndex]?.number} / 05
            </span>
          </div>

          {/* Rotating slides stage */}
          <div className="relative flex-1">
            {chapters.map((chapter, idx) => (
              <RotatingSlide
                key={chapter.id}
                chapter={chapter}
                index={idx}
                activeIndex={activeIndex}
                activeFloat={activeFloat}
                onOpenDetails={onOpenDetails}
              >
                {renderBody(chapter)}
              </RotatingSlide>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
