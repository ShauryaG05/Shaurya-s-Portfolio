import { ArrowUpRight } from '@phosphor-icons/react'

export function ChapterShell({
  chapter,
  onOpenDetails,
  children,
  footerSlot,
  sectionRef,
  pinRunway = false,
  showGrid = false,
}) {
  const pillStyle = chapter.dark
    ? 'bg-paper text-ink hover:bg-paper/90 focus-visible:outline-paper'
    : 'bg-ink text-paper hover:bg-ink/90 focus-visible:outline-ink'

  const mutedText = chapter.dark ? 'text-paper/70' : 'text-ink/65'

  const innerContent = (
    <div
      className={`relative flex w-full flex-col justify-between px-6 sm:px-10 ${pinRunway
        ? 'sticky top-0 min-h-[100dvh] py-10 sm:py-14'
        : chapter.compact
          ? 'flex-1 py-10 sm:py-14'
          : 'min-h-[100dvh] flex-1 py-10 sm:py-14'
        }`}
    >
      {showGrid && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[28px]"
          style={{
            backgroundImage: chapter.dark
              ? 'repeating-linear-gradient(90deg,rgba(250,250,245,.06) 0 1px,transparent 1px 8.333%)'
              : 'repeating-linear-gradient(90deg,rgba(10,10,10,.05) 0 1px,transparent 1px 8.333%)',
          }}
        />
      )}

      <div
        className={`relative z-10 flex w-full flex-1 flex-col ${chapter.compact ? 'gap-10 sm:gap-12' : 'justify-between gap-8'
          }`}
      >
        {/* Top Row: Chapter Title + View Details Pill */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className={`font-mono text-xs font-semibold tabular-nums ${mutedText}`}>
              {chapter.number} / {chapter.name}
            </p>
            <h2
              id={`chapter-heading-${chapter.id}`}
              className="mt-2 text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.04em]"
            >
              {chapter.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenDetails(chapter)}
            className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-semibold shadow-[0_2px_10px_rgba(10,10,10,.12)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 ${pillStyle}`}
          >
            <span>View details</span>
            <ArrowUpRight size={15} weight="bold" />
          </button>
        </div>

        {/* Main Chapter Content (reserves space on desktop right for persistent avatar in Chapters 1-5) */}
        <div
          className={
            chapter.id === 'wrapup'
              ? `${chapter.compact ? '' : 'my-auto '}w-full`
              : `${chapter.compact ? '' : 'my-auto '}w-full lg:pr-[280px]`
          }
        >
          {children}
        </div>

        {/* Optional footer row (e.g. mobile avatar slot or bottom-left shrunk badge) */}
        {footerSlot ? <div className="relative z-10">{footerSlot}</div> : null}
      </div>
    </div>
  )

  return (
    <section
      ref={sectionRef}
      data-chapter-id={chapter.id}
      aria-labelledby={`chapter-heading-${chapter.id}`}
      style={{ backgroundColor: chapter.bg }}
      className={`relative flex w-full flex-col rounded-[28px] ${
        pinRunway ? 'min-h-[250dvh]' : chapter.compact ? '' : 'min-h-[100dvh]'
      } ${chapter.dark ? 'text-paper' : 'text-ink'} ${
        chapter.bg === '#fafaf5' ? 'border border-ink/10' : ''
      }`}
    >
      {innerContent}
    </section>
  )
}
