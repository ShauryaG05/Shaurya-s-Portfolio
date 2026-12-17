import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export function AnalyticsDashboard({ data }) {
  return (
    <div className="mx-auto w-full max-w-2xl rounded-[26px] border-4 border-ink/85 bg-[#0f172a] p-3 text-paper shadow-[0_24px_54px_rgba(10,10,10,.32)] sm:p-4">
      {/* Device top bezel */}
      <div className="mb-3 flex items-center justify-between border-b border-paper/10 px-2 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-paper/35" aria-hidden />
          <span className="font-mono text-xs font-semibold text-paper/85">Platform Reporting View</span>
        </div>
        <span className="rounded-full bg-butter px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink">
          Sample data
        </span>
      </div>

      {/* Chart surface */}
      <div className="rounded-2xl bg-[#162136] p-3 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p className="font-semibold text-paper">Sample Weekly Activity (Bar + Line)</p>
          <div className="flex items-center gap-3 font-mono text-[11px] text-paper/75">
            <span className="flex items-center gap-1.5">
              <span className="inline-block size-2.5 rounded-xs bg-[#60a5fa]" aria-hidden />
              Records (Bar)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-3 bg-butter" aria-hidden />
              Throughput (Line)
            </span>
          </div>
        </div>

        <div className="h-[195px] w-full min-w-0 sm:h-[210px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
              <CartesianGrid stroke="rgba(250,250,245,0.1)" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fill: 'rgba(250,250,245,0.72)', fontSize: 11 }}
                axisLine={{ stroke: 'rgba(250,250,245,0.18)' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: 'rgba(250,250,245,0.72)', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0a0a',
                  border: '1px solid rgba(250,250,245,0.18)',
                  borderRadius: '12px',
                  color: '#fafaf5',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="records" name="Records (sample)" fill="#60a5fa" radius={[6, 6, 0, 0]} barSize={28} />
              <Line
                type="monotone"
                dataKey="throughput"
                name="Throughput (sample)"
                stroke="#ffe98a"
                strokeWidth={3}
                dot={{ r: 4, fill: '#ffe98a', stroke: '#0f172a', strokeWidth: 2 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <p className="mt-2 font-mono text-[11px] text-paper/60">
          Note: Values above are illustrative sample data representing Recharts bar and line reporting.
        </p>
      </div>
    </div>
  )
}
