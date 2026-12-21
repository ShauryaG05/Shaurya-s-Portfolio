export function LegacyBrowserMockup() {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/20 bg-[#f4f1e6] text-ink shadow-[0_14px_34px_rgba(10,10,10,.14)]">
      {/* Classic browser bar */}
      <div className="flex items-center justify-between gap-3 border-b border-ink/15 bg-[#e4decb] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-ink/35" />
          <span className="size-2.5 rounded-full bg-ink/25" />
          <span className="size-2.5 rounded-full bg-ink/20" />
        </div>
        <div className="truncate rounded-md border border-ink/15 bg-paper px-3 py-1 font-mono text-[11px] text-ink/75">
          legacy-portal.local/index.php?view=dashboard
        </div>
        <span className="font-mono text-[10px] font-semibold text-ink/55">PHP + Smarty</span>
      </div>

      {/* Legacy layout preview */}
      <div className="grid gap-4 p-4 sm:grid-cols-[175px_1fr] sm:p-5">
        <aside className="rounded-xl border border-ink/15 bg-paper/75 p-3.5 font-mono text-xs">
          <p className="font-bold text-ink/85">templates/</p>
          <ul className="mt-2 space-y-1.5 text-[11px] text-ink/70">
            <li>header.tpl</li>
            <li>sidebar.tpl</li>
            <li className="font-semibold text-ink">dashboard.tpl</li>
            <li>profile.tpl</li>
            <li>footer.tpl</li>
          </ul>
        </aside>

        <div className="space-y-3">
          <div className="rounded-xl border border-ink/15 bg-paper p-3.5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-semibold text-ink/60">Server-Rendered Smarty Block</p>
              <span className="font-mono text-[10px] text-ink/50">dashboard.tpl</span>
            </div>
            <pre className="mt-2 overflow-x-auto font-mono text-xs leading-relaxed text-ink/85">
{`<?php $smarty->assign('rows', $records); ?>
{foreach from=$rows item=row}
  <tr><td>{$row.name|escape}</td></tr>
{/foreach}`}
            </pre>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            <div className="rounded-xl border border-ink/15 bg-paper/80 p-3">
              <p className="font-mono text-[11px] font-semibold text-ink/60">Coupling</p>
              <p className="mt-1 text-xs font-bold">Mixed Logic &amp; UI</p>
              <p className="mt-0.5 text-[11px] leading-snug text-ink/70">PHP variables fed directly into Smarty template markup.</p>
            </div>
            <div className="rounded-xl border border-ink/15 bg-paper/80 p-3">
              <p className="font-mono text-[11px] font-semibold text-ink/60">Navigation</p>
              <p className="mt-1 text-xs font-bold">Full Page Reloads</p>
              <p className="mt-0.5 text-[11px] leading-snug text-ink/70">Each view and form action re-rendered on the server.</p>
            </div>
            <div className="rounded-xl border border-ink/15 bg-paper/80 p-3">
              <p className="font-mono text-[11px] font-semibold text-ink/60">Maintainability</p>
              <p className="mt-1 text-xs font-bold">Limited Reuse</p>
              <p className="mt-0.5 text-[11px] leading-snug text-ink/70">Dynamic UI widgets required duplicating template fragments.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ModernBrowserMockup({ badges }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/15 bg-paper text-ink shadow-[0_18px_42px_rgba(10,10,10,.16)]">
      {/* Modern browser bar */}
      <div className="flex items-center justify-between gap-3 border-b border-ink/10 bg-[#eef1f8] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-azure" />
          <span className="size-2.5 rounded-full bg-navy/40" />
          <span className="size-2.5 rounded-full bg-ink/20" />
        </div>
        <div className="truncate rounded-full border border-ink/10 bg-paper px-3 py-1 font-mono text-[11px] text-ink/75">
          app.platform.internal/workspace
        </div>
        <span className="font-mono text-[10px] font-semibold text-azure">React SPA</span>
      </div>

      {/* Modern React UI mockup */}
      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-3.5">
          <div>
            <p className="text-sm font-bold tracking-tight">Modular Component Architecture</p>
            <p className="text-xs text-ink/65">Client-side views backed by Express JSON endpoints</p>
          </div>
          <ul className="flex flex-wrap gap-1.5" aria-label="MERN stack technologies">
            {badges.map((badge) => (
              <li
                key={badge}
                className="inline-flex h-7 items-center rounded-full bg-azure/12 px-3 font-mono text-xs font-semibold text-azure"
              >
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-ink/10 bg-[#eef1f8]/65 p-3.5">
            <p className="font-mono text-[11px] text-ink/60">Frontend</p>
            <p className="mt-1 text-sm font-bold">React Views</p>
            <p className="mt-1 text-xs leading-snug text-ink/70">Reusable state-driven components replacing .tpl partials without full reloads.</p>
          </div>
          <div className="rounded-xl border border-ink/10 bg-[#eef1f8]/65 p-3.5">
            <p className="font-mono text-[11px] text-ink/60">API Layer</p>
            <p className="mt-1 text-sm font-bold">Express + Node</p>
            <p className="mt-1 text-xs leading-snug text-ink/70">Dedicated REST routes separating server logic cleanly from presentation.</p>
          </div>
          <div className="rounded-xl border border-ink/10 bg-[#eef1f8]/65 p-3.5">
            <p className="font-mono text-[11px] text-ink/60">Persistence</p>
            <p className="mt-1 text-sm font-bold">MongoDB</p>
            <p className="mt-1 text-xs leading-snug text-ink/70">Document storage aligned directly with JSON payloads across the stack.</p>
          </div>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ink/10 bg-[#eef1f8]/45 px-3.5 py-2.5 font-mono text-[11px] text-ink/75">
          <span>Flow: React Client -&gt; Express API -&gt; MongoDB</span>
          <span className="font-semibold text-azure">SPA + REST</span>
        </div>
      </div>
    </div>
  )
}
