import {
  ArrowsLeftRight,
  Atom,
  ChartBar,
  ChartLineUp,
  Code,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  GitMerge,
  LockKey,
  Plugs,
  ShieldCheck,
} from '@phosphor-icons/react'

const ICON_MAP = {
  php: Code,
  smarty: FileCode,
  mongodb: Database,
  express: Plugs,
  react: Atom,
  node: Cpu,
  recharts: ChartBar,
  md5: LockKey,
  tortoisegit: GitBranch,
  migration: ArrowsLeftRight,
  dashboards: ChartLineUp,
  privacy: ShieldCheck,
  workflow: GitMerge,
}

export function CarouselCard({
  card,
  isActive,
  onActivate,
  onDeactivate,
  className = '',
  style,
}) {
  const Icon = ICON_MAP[card.iconKey] || Code

  return (
    <button
      type="button"
      onMouseEnter={() => onActivate(card.id)}
      onMouseLeave={onDeactivate}
      onFocus={() => onActivate(card.id)}
      onBlur={onDeactivate}
      aria-expanded={isActive}
      style={style}
      className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-[transform,border-color,background-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper ${
        isActive
          ? 'z-30 scale-[1.04] border-azure bg-[#151c29] shadow-[0_20px_50px_rgba(0,0,0,.65)]'
          : 'border-paper/15 bg-[#11151d]/95 shadow-[0_12px_32px_rgba(0,0,0,.45)] hover:border-paper/35'
      } ${className}`}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-azure/20 text-[#93c5fd]">
          <Icon size={18} weight="bold" />
        </span>
        <span className="rounded-full border border-paper/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-paper/70">
          {card.category}
        </span>
      </div>

      <div className="mt-3">
        <h3 className="text-base font-bold tracking-tight text-paper sm:text-lg">{card.name}</h3>
        <p className="mt-1 text-xs leading-snug text-paper/75">{card.description}</p>
        {isActive && (
          <p className="mt-2.5 border-t border-paper/12 pt-2 text-xs leading-relaxed text-butter">
            {card.expandedNote}
          </p>
        )}
      </div>
    </button>
  )
}
