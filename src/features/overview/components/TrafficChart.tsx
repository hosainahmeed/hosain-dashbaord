import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ChartTooltip } from '@/features/overview/components/ChartTooltip'
import type { Overview } from '@/features/overview/types'
import { formatNumber, formatShortDay } from '@/lib/format'

type TrafficChartProps = { data: Overview['daily'] }

const ACCENT = '#a291fd'
const SECONDARY = 'rgba(245,245,247,0.55)'
const AXIS = 'rgba(245,245,247,0.5)'

export function TrafficChart({ data }: TrafficChartProps) {
  const total = data.reduce((sum, day) => sum + day.pageViews, 0)
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-4 text-[13px] text-text-2">
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-4 rounded-full bg-accent" aria-hidden="true" />
          Page views
        </span>
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-4 rounded-full bg-text-2" aria-hidden="true" />
          Unique visitors
        </span>
      </div>
      <div
        className="h-64 w-full sm:h-72"
        role="img"
        aria-label={`Daily page views and unique visitors. ${formatNumber(total)} page views in this range.`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -16 }}>
            <defs>
              <linearGradient id="views-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={ACCENT} stopOpacity={0.28} />
                <stop offset="100%" stopColor={ACCENT} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
            <XAxis
              dataKey="date"
              tickFormatter={(value: string) => formatShortDay(value)}
              tick={{ fill: AXIS, fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              minTickGap={24}
              tickMargin={8}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: AXIS, fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              width={48}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.12)' }} />
            <Area
              type="monotone"
              dataKey="pageViews"
              stroke={ACCENT}
              strokeWidth={2}
              fill="url(#views-fill)"
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
            <Area
              type="monotone"
              dataKey="uniqueVisitors"
              stroke={SECONDARY}
              strokeWidth={1.5}
              strokeDasharray="4 4"
              fill="transparent"
              activeDot={{ r: 3.5, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
