import { GitCommit } from '@phosphor-icons/react'

export function CommitTimeline({ commits }) {
  return (
    <div className="rounded-2xl border border-ink/12 bg-paper p-5 text-ink shadow-[0_14px_34px_rgba(10,10,10,.1)] sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs font-semibold text-azure">TortoiseGit Migration Log</p>
        <span className="rounded-full border border-ink/15 px-3 py-0.5 font-mono text-[11px] text-ink/70">
          Sample placeholder timeline
        </span>
      </div>

      <ol className="relative space-y-3 pl-6 before:absolute before:bottom-2 before:left-[9px] before:top-2 before:w-px before:bg-ink/20">
        {commits.map((c) => (
          <li key={c.hash} className="relative">
            <span
              aria-hidden
              className="absolute -left-6 top-1 grid size-5 place-items-center rounded-full bg-azure text-paper"
            >
              <GitCommit size={12} weight="bold" />
            </span>

            <div className="rounded-xl border border-ink/10 bg-[#eef1f8]/70 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink/65">
                <span>
                  {c.stage} · {c.hash}
                </span>
                <span>{c.date}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-ink">{c.message}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-4 grid gap-2.5 border-t border-ink/10 pt-4 sm:grid-cols-3">
        <div className="rounded-xl bg-[#eef1f8]/60 p-3">
          <p className="font-mono text-[11px] font-semibold text-azure">Visual Diffs</p>
          <p className="mt-1 text-xs text-ink/75">Reviewed file changes side-by-side before committing.</p>
        </div>
        <div className="rounded-xl bg-[#eef1f8]/60 p-3">
          <p className="font-mono text-[11px] font-semibold text-azure">Branch Isolation</p>
          <p className="mt-1 text-xs text-ink/75">Kept migration work separate from legacy production.</p>
        </div>
        <div className="rounded-xl bg-[#eef1f8]/60 p-3">
          <p className="font-mono text-[11px] font-semibold text-azure">Staged Commits</p>
          <p className="mt-1 text-xs text-ink/75">Grouped API and UI updates into clean checkpoints.</p>
        </div>
      </div>
    </div>
  )
}
