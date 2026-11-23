import { Link } from 'react-router-dom'
import type { Overview } from '@/features/overview/types'
import { formatNumber } from '@/lib/format'

type ContentCountsProps = { counts: Overview['counts'] }

export function ContentCounts({ counts }: ContentCountsProps) {
  const rows = [
    {
      to: '/projects',
      label: 'Projects',
      value: `${formatNumber(counts.publishedProjects)} / ${formatNumber(counts.projects)}`,
      hint: 'published',
    },
    { to: '/experience', label: 'Experience', value: formatNumber(counts.experience) },
    { to: '/testimonials', label: 'Testimonials', value: formatNumber(counts.testimonials) },
    { to: '/skills', label: 'Skills', value: formatNumber(counts.skills) },
    { to: '/messages', label: 'Messages', value: formatNumber(counts.totalMessages), hint: 'total' },
  ]
  return (
    <ul className="-mx-2 flex flex-col">
      {rows.map((row) => (
        <li key={row.to} className="border-b border-divider last:border-0">
          <Link
            to={row.to}
            className="flex min-h-11 items-center justify-between gap-3 rounded-[12px] px-2 py-2.5 transition-colors duration-150 hover:bg-fill"
          >
            <span className="text-[14px] font-medium text-text-2">{row.label}</span>
            <span className="text-[14px] font-semibold tabular-nums text-text">
              {row.value}
              {row.hint && <span className="ml-1.5 font-normal text-text-3">{row.hint}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
