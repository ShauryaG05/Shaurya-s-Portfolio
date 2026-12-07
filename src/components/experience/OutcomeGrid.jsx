export function OutcomeGrid({ outcomes, dark = false }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {outcomes.map((item) => (
        <li
          key={item.label}
          className={`rounded-2xl border p-5 transition-transform duration-200 hover:-translate-y-0.5 ${
            dark
              ? 'border-paper/15 bg-paper/[0.06] text-paper'
              : 'border-ink/12 bg-white text-ink shadow-[0_2px_12px_rgba(10,10,10,.06)]'
          }`}
        >
          <p className={`font-mono text-[11px] font-semibold ${dark ? 'text-butter' : 'text-azure'}`}>
            {item.label}
          </p>
          <h3 className="mt-2 text-xl font-bold tracking-tight">{item.value}</h3>
          <p className={`mt-1.5 text-sm ${dark ? 'text-paper/75' : 'text-ink/70'}`}>{item.note}</p>
        </li>
      ))}
    </ul>
  )
}
