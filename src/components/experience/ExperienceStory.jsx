import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion, useScroll } from 'motion/react'
import { CHAPTERS, EXPERIENCE_META } from './experienceData'
import { ChapterShell } from './ChapterShell'
import { DetailsModal } from './DetailsModal'
import { InlineChapterAvatar, PersistentAvatarStage, WrapupAvatarBadge } from './ExperienceAvatar'
import { ScrollWordHighlight } from './ScrollWordHighlight'
import { LegacyBrowserMockup, ModernBrowserMockup } from './MigrationMockups'
import { AnalyticsDashboard } from './AnalyticsDashboard'
import { ScratchMd5Card } from './ScratchMd5Card'
import { CommitTimeline } from './CommitTimeline'
import { OutcomeGrid } from './OutcomeGrid'
import { RotatingSlidesStage } from './RotatingSlidesStage'

export function ExperienceStory() {
  const reduce = useReducedMotion()
  const rootRef = useRef(null)
  const introRef = useRef(null)
  const [activeId, setActiveId] = useState(CHAPTERS[0].id)
  const [rotatingSlideId, setRotatingSlideId] = useState(CHAPTERS[1].id)
  const [modalChapter, setModalChapter] = useState(null)

  const introChapter = CHAPTERS[0]
  const middleChapters = CHAPTERS.slice(1, 5)
  const wrapupChapter = CHAPTERS[5]

  // Locked 1:1 to Intro's exact sticky pin range (start start -> end end)
  const { scrollYProgress: introProgress } = useScroll({
    target: introRef,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const nodes = root.querySelectorAll('[data-chapter-id]')
    if (!nodes.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-chapter-id')
            if (id) setActiveId(id)
          }
        }
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    )

    nodes.forEach((n) => observer.observe(n))
    return () => observer.disconnect()
  }, [])

  const handleRotatingSlideChange = useCallback((slideId) => {
    setRotatingSlideId(slideId)
    setActiveId(slideId)
  }, [])

  const resolvedId = activeId === 'intro' || activeId === 'wrapup' ? activeId : rotatingSlideId
  const activeChapter = CHAPTERS.find((ch) => ch.id === resolvedId) || introChapter

  const renderChapterBody = (chapter) => {
    switch (chapter.id) {
      case 'intro':
        return (
          <div className="space-y-6">
            <p className="text-sm font-semibold text-ink/70 sm:text-base">
              {EXPERIENCE_META.role} at {EXPERIENCE_META.company} · {EXPERIENCE_META.period}
            </p>
            <ScrollWordHighlight text={chapter.statement} progress={introProgress} />
          </div>
        )
      case 'before':
        return <LegacyBrowserMockup />
      case 'after':
        return <ModernBrowserMockup badges={chapter.stackBadges} />
      case 'modules':
        return (
          <div className="grid items-stretch gap-4 md:grid-cols-2">
            <AnalyticsDashboard data={chapter.sampleChartData} />
            <ScratchMd5Card explanation={chapter.md5Explanation} />
          </div>
        )
      case 'workflow':
        return <CommitTimeline commits={chapter.commits} />
      case 'wrapup':
        return <OutcomeGrid outcomes={chapter.outcomes} dark={chapter.dark} />
      default:
        return null
    }
  }

  return (
    <div id="experience" ref={rootRef} className="flex flex-col gap-3">
      {/* Intro + Scroll-Rotating Slides with persistent desktop avatar */}
      <div className="relative flex flex-col gap-3">
        <PersistentAvatarStage chapter={activeChapter} visible={activeId !== 'wrapup'} />

        {/* 01 · Intro (Paper theme + grid + word-by-word scroll reveal) */}
        <ChapterShell
          chapter={introChapter}
          sectionRef={introRef}
          pinRunway={!reduce}
          showGrid
          onOpenDetails={setModalChapter}
          footerSlot={<InlineChapterAvatar chapter={introChapter} />}
        >
          {renderChapterBody(introChapter)}
        </ChapterShell>

        {/* 02–05 · Scroll-driven rotating slides over STACK letter wall */}
        <RotatingSlidesStage
          chapters={middleChapters}
          renderBody={renderChapterBody}
          onActiveChange={handleRotatingSlideChange}
          onOpenDetails={setModalChapter}
        />
      </div>

      {/* 06 · Outro Summary (matches Intro light Paper + grid theme + 2 months duration) */}
      <ChapterShell
        chapter={wrapupChapter}
        showGrid
        onOpenDetails={setModalChapter}
        footerSlot={<WrapupAvatarBadge speech={wrapupChapter.speech} />}
      >
        {renderChapterBody(wrapupChapter)}
      </ChapterShell>

      <DetailsModal chapter={modalChapter} onClose={() => setModalChapter(null)} />
    </div>
  )
}
