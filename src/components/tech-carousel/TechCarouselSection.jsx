import { useEffect, useMemo, useRef, useState } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  useVelocity,
} from 'motion/react'
import { LetterWall } from './LetterWall'
import { CarouselCard } from './CarouselCard'

// Single top-level configuration for the Tech Carousel section.
// Replace [DESCRIPTION_1..13] placeholders with your exact project notes.
export const TECH_CAROUSEL_CONFIG = {
  word: 'STACK',
  rowsDesktop: 5,
  rowsMobile: 3,
  marqueeBaseSpeed: 32,
  velocityBoostMax: 2.8,
  scrollRunwayVh: 320,
  introWipeEnd: 0.22,
  outroWipeStart: 0.78,
  laneTopPct: [17, 43, 69],
  cards: [
    {
      id: 'php',
      category: 'Tech · Legacy',
      name: 'PHP',
      iconKey: 'php',
      description: '[DESCRIPTION_1] Legacy server logic replaced during migration.',
      expandedNote: '[DESCRIPTION_1] Audited existing PHP route handlers before rebuilding endpoints in Express.',
      row: 0,
      width: 265,
      speed: 40,
      delay: 0,
      direction: -1,
    },
    {
      id: 'smarty',
      category: 'Tech · Legacy',
      name: 'Smarty (legacy)',
      iconKey: 'smarty',
      description: '[DESCRIPTION_2] Server template layer retired in the rewrite.',
      expandedNote: '[DESCRIPTION_2] Mapped Smarty .tpl partials into modular React components.',
      row: 1,
      width: 280,
      speed: 34,
      delay: 0,
      direction: 1,
    },
    {
      id: 'mongodb',
      category: 'Tech · MERN',
      name: 'MongoDB',
      iconKey: 'mongodb',
      description: '[DESCRIPTION_3] Document store used in the migrated stack.',
      expandedNote: '[DESCRIPTION_3] Structured document collections supporting the new Express API layer.',
      row: 2,
      width: 260,
      speed: 44,
      delay: 0,
      direction: -1,
    },
    {
      id: 'express',
      category: 'Tech · MERN',
      name: 'Express',
      iconKey: 'express',
      description: '[DESCRIPTION_4] REST API routing layer built on Node.js.',
      expandedNote: '[DESCRIPTION_4] Replaced inline PHP scripts with dedicated Express middleware and routes.',
      row: 0,
      width: 255,
      speed: 40,
      delay: 1,
      direction: -1,
    },
    {
      id: 'react',
      category: 'Tech · MERN',
      name: 'React',
      iconKey: 'react',
      description: '[DESCRIPTION_5] Component UI replacing Smarty templates.',
      expandedNote: '[DESCRIPTION_5] Rebuilt platform views as interactive state-driven React components.',
      row: 1,
      width: 255,
      speed: 34,
      delay: 1,
      direction: 1,
    },
    {
      id: 'nodejs',
      category: 'Tech · MERN',
      name: 'Node.js',
      iconKey: 'node',
      description: '[DESCRIPTION_6] Server runtime powering the new backend.',
      expandedNote: '[DESCRIPTION_6] Unified backend execution in JavaScript across API and tooling.',
      row: 2,
      width: 255,
      speed: 44,
      delay: 1,
      direction: -1,
    },
    {
      id: 'recharts',
      category: 'Tech · Charts',
      name: 'Recharts',
      iconKey: 'recharts',
      description: '[DESCRIPTION_7] Charting library for platform metrics.',
      expandedNote: '[DESCRIPTION_7] Rendered responsive bar and line reporting views inside React.',
      row: 0,
      width: 270,
      speed: 40,
      delay: 2,
      direction: -1,
    },
    {
      id: 'md5',
      category: 'Tech · Security',
      name: 'MD5 hashing',
      iconKey: 'md5',
      description: '[DESCRIPTION_8] Hashing technique applied in the platform.',
      expandedNote: '[DESCRIPTION_8] Generated deterministic 128-bit digests where legacy/user hashing applied.',
      row: 1,
      width: 275,
      speed: 34,
      delay: 2,
      direction: 1,
    },
    {
      id: 'tortoisegit',
      category: 'Tech · Git',
      name: 'TortoiseGit',
      iconKey: 'tortoisegit',
      description: '[DESCRIPTION_9] Version control client for migration commits.',
      expandedNote: '[DESCRIPTION_9] Managed branches, visual diffs, and staged commits across migration phases.',
      row: 2,
      width: 265,
      speed: 44,
      delay: 2,
      direction: -1,
    },
    {
      id: 'migration',
      category: 'Concept',
      name: 'Platform migration',
      iconKey: 'migration',
      description: '[DESCRIPTION_10] Legacy PHP + Smarty to modern MERN.',
      expandedNote: '[DESCRIPTION_10] Transitioned the company platform incrementally from legacy templates to MERN.',
      row: 0,
      width: 315,
      speed: 40,
      delay: 3,
      direction: -1,
    },
    {
      id: 'dashboards',
      category: 'Concept',
      name: 'Data visualisation dashboards',
      iconKey: 'dashboards',
      description: '[DESCRIPTION_11] Turning records into clear charts.',
      expandedNote: '[DESCRIPTION_11] Built interactive dashboard views using Recharts inside the React frontend.',
      row: 1,
      width: 330,
      speed: 34,
      delay: 3,
      direction: 1,
    },
    {
      id: 'privacy',
      category: 'Concept',
      name: 'Hashing for user profile password privacy',
      iconKey: 'privacy',
      description: '[DESCRIPTION_12] Protecting stored user credentials.',
      expandedNote: '[DESCRIPTION_12] Applied hashing techniques to keep user profile passwords protected instead of plaintext.',
      row: 2,
      width: 335,
      speed: 44,
      delay: 3,
      direction: -1,
    },
    {
      id: 'workflow',
      category: 'Concept',
      name: 'Version control workflow',
      iconKey: 'workflow',
      description: '[DESCRIPTION_13] Structured branching and commit review.',
      expandedNote: '[DESCRIPTION_13] Used TortoiseGit to track changes cleanly throughout the migration.',
      row: 0,
      width: 300,
      speed: 40,
      delay: 4,
      direction: -1,
    },
  ],
}

function RotaryCard({
  card,
  slotOffset,
  laneStride,
  topPct,
  cardWidth,
  paused,
  inView,
  isActive,
  onActivate,
  onDeactivate,
}) {
  const x = useMotionValue(slotOffset)
  const posRef = useRef(slotOffset)

  useEffect(() => {
    posRef.current = slotOffset
    x.set(slotOffset)
  }, [slotOffset, x])

  useAnimationFrame((_, delta) => {
    if (paused || !inView) return
    const dt = Math.min(delta, 50) / 1000
    let next = posRef.current + card.direction * card.speed * dt
    const minX = -(cardWidth + 32)
    const maxX = minX + laneStride

    if (card.direction < 0 && next < minX) next += laneStride
    if (card.direction > 0 && next > maxX) next -= laneStride

    posRef.current = next
    x.set(next)
  })

  return (
    <motion.div
      style={{
        x,
        top: `${topPct}%`,
        width: `${cardWidth}px`,
      }}
      className="absolute left-0 will-change-transform"
    >
      <CarouselCard
        card={card}
        isActive={isActive}
        onActivate={onActivate}
        onDeactivate={onDeactivate}
        className="w-full"
      />
    </motion.div>
  )
}

export function TechCarouselSection({ config = TECH_CAROUSEL_CONFIG }) {
  const reduce = useReducedMotion()
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const [inView, setInView] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [stageWidth, setStageWidth] = useState(1200)
  const [activeCardId, setActiveCardId] = useState(null)

  const { scrollY, scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const scrollVelocity = useVelocity(scrollY)

  const introClip = useTransform(
    scrollYProgress,
    [0, config.introWipeEnd],
    ['inset(0% 0% 0% 0%)', 'inset(0% 0% 100% 0%)']
  )
  const outroClip = useTransform(
    scrollYProgress,
    [config.outroWipeStart, 1],
    ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)']
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const sync = () => setIsMobile(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const updateWidth = () => {
      setStageWidth(Math.max(300, el.clientWidth))
    }
    updateWidth()
    const ro = new ResizeObserver(updateWidth)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Precompute non-overlapping horizontal lane slots for each row
  const laneLayout = useMemo(() => {
    const rows = [0, 1, 2]
    const gap = isMobile ? 20 : 28
    const out = []

    for (const r of rows) {
      const rowCards = config.cards.filter((c) => c.row === r)
      const widths = rowCards.map((c) => (isMobile ? Math.min(280, Math.round(stageWidth * 0.7)) : c.width))
      const sumWithGaps = widths.reduce((acc, w) => acc + w + gap, 0)
      const stride = Math.max(stageWidth + 320, sumWithGaps)
      let cursor = -(widths[0] || 260)

      rowCards.forEach((c, idx) => {
        const w = widths[idx]
        out.push({
          card: c,
          cardWidth: w,
          slotOffset: cursor,
          laneStride: stride,
          topPct: config.laneTopPct[r] ?? 20,
        })
        cursor += w + gap + Math.max(0, (stride - sumWithGaps) / Math.max(1, rowCards.length))
      })
    }

    return out
  }, [config.cards, config.laneTopPct, isMobile, stageWidth])

  // Reduced-motion variant: static letter wall, static responsive grid, simple fade
  if (reduce) {
    return (
      <section
        id="tech-carousel"
        aria-labelledby="tech-carousel-heading"
        className="relative overflow-hidden rounded-[28px] bg-[#08090c] px-5 py-12 text-paper sm:px-10 sm:py-16"
      >
        <LetterWall
          word={config.word}
          rowsDesktop={config.rowsDesktop}
          rowsMobile={config.rowsMobile}
          isMobile={isMobile}
          scrollVelocity={scrollVelocity}
          active={false}
          reduced
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35 }}
          className="relative z-10 mx-auto max-w-[1160px]"
        >
          <div className="mb-8 inline-block rounded-2xl bg-[#08090c]/90 px-4 py-3">
            <p className="font-mono text-xs font-semibold text-azure">Migration Stack &amp; Concepts</p>
            <h2 id="tech-carousel-heading" className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
              Built with these tools
            </h2>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {config.cards.map((card) => (
              <li key={card.id}>
                <CarouselCard
                  card={card}
                  isActive={activeCardId === card.id}
                  onActivate={setActiveCardId}
                  onDeactivate={() => setActiveCardId(null)}
                  className="h-full w-full"
                />
              </li>
            ))}
          </ul>
        </motion.div>
      </section>
    )
  }

  const streamPaused = activeCardId !== null

  return (
    <section
      id="tech-carousel"
      ref={sectionRef}
      aria-labelledby="tech-carousel-heading"
      style={{ height: `${config.scrollRunwayVh}dvh` }}
      className="relative w-full"
    >
      {/* Screen-reader accessible ordered list of all carousel items */}
      <ul className="sr-only">
        {config.cards.map((card) => (
          <li key={`sr-${card.id}`}>
            {card.name} ({card.category}): {card.description} {card.expandedNote}
          </li>
        ))}
      </ul>

      <div className="sticky top-3 h-[calc(100dvh-1.5rem)] w-full sm:top-4 sm:h-[calc(100dvh-2rem)]">
        <div
          ref={stageRef}
          className="relative size-full overflow-hidden rounded-[28px] bg-[#08090c] text-paper shadow-[0_16px_48px_rgba(10,10,10,.22)]"
        >
          {/* Oversized repeating typographic letter wall */}
          <LetterWall
            word={config.word}
            rowsDesktop={config.rowsDesktop}
            rowsMobile={config.rowsMobile}
            isMobile={isMobile}
            baseSpeed={config.marqueeBaseSpeed}
            velocityBoostMax={config.velocityBoostMax}
            scrollVelocity={scrollVelocity}
            active={inView && !streamPaused}
          />

          {/* Top heading zone with protective dark scrim so cards never overlap heading illegibly */}
          <header className="pointer-events-none relative z-20 bg-gradient-to-b from-[#08090c] via-[#08090c]/90 to-transparent px-6 pb-6 pt-5 sm:px-10 sm:pt-7">
            <p className="font-mono text-xs font-semibold text-[#93c5fd]">Migration Stack &amp; Concepts</p>
            <h2 id="tech-carousel-heading" className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Tools behind the rewrite
            </h2>
          </header>

          {/* Rotary horizontal card stream */}
          <div className="absolute inset-0 z-10 overflow-hidden">
            {laneLayout.map(({ card, cardWidth, slotOffset, laneStride, topPct }) => (
              <RotaryCard
                key={card.id}
                card={card}
                cardWidth={cardWidth}
                slotOffset={slotOffset}
                laneStride={laneStride}
                topPct={topPct}
                paused={streamPaused}
                inView={inView}
                isActive={activeCardId === card.id}
                onActivate={setActiveCardId}
                onDeactivate={() => setActiveCardId(null)}
              />
            ))}
          </div>

          {/* Scrubbed Intro Accent Wipe */}
          <motion.div
            aria-hidden="true"
            style={{ clipPath: introClip }}
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-azure text-paper"
          >
            <span className="font-mono text-sm font-semibold tracking-[0.18em] sm:text-base">
              ( INTRO )
            </span>
          </motion.div>

          {/* Scrubbed Outro Accent Wipe */}
          <motion.div
            aria-hidden="true"
            style={{ clipPath: outroClip }}
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-azure text-paper"
          >
            <span className="font-mono text-sm font-semibold tracking-[0.18em] sm:text-base">
              ( OUTRO )
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
