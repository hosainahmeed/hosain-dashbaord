const dateFormatter = new Intl.DateTimeFormat('en', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})
const dateTimeFormatter = new Intl.DateTimeFormat('en', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})
const timeFormatter = new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' })
const monthFormatter = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' })
const shortDayFormatter = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short' })
const numberFormatter = new Intl.NumberFormat('en')
const relativeFormatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

const isValid = (date: Date) => !Number.isNaN(date.getTime())

export function formatDate(value?: string): string {
  if (!value) return '—'
  const date = new Date(value)
  return isValid(date) ? dateFormatter.format(date) : '—'
}

export function formatDateTime(value?: string): string {
  if (!value) return '—'
  const date = new Date(value)
  return isValid(date) ? dateTimeFormatter.format(date) : '—'
}

export function formatTime(value?: string): string {
  if (!value) return ''
  const date = new Date(value)
  return isValid(date) ? timeFormatter.format(date) : ''
}

export function formatShortDay(value: string): string {
  const date = new Date(`${value}T00:00:00`)
  return isValid(date) ? shortDayFormatter.format(date) : value
}

export function formatMonth(value?: string | null): string {
  if (!value) return ''
  const date = new Date(`${value}-01T00:00:00`)
  return isValid(date) ? monthFormatter.format(date) : value
}

export function formatNumber(value: number): string {
  return numberFormatter.format(value)
}

const RELATIVE_STEPS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 31_536_000],
  ['month', 2_592_000],
  ['week', 604_800],
  ['day', 86_400],
  ['hour', 3_600],
  ['minute', 60],
]

export function formatRelative(value?: string): string {
  if (!value) return ''
  const date = new Date(value)
  if (!isValid(date)) return ''
  const seconds = Math.round((date.getTime() - Date.now()) / 1000)
  for (const [unit, size] of RELATIVE_STEPS) {
    if (Math.abs(seconds) >= size) return relativeFormatter.format(Math.round(seconds / size), unit)
  }
  return 'just now'
}

export function formatDuration(ms?: number | null): string {
  const totalSeconds = Math.max(0, Math.round((ms ?? 0) / 1000))
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  if (hours) return minutes ? `${hours}h ${minutes}m` : `${hours}h`
  if (minutes) return seconds ? `${minutes}m ${seconds}s` : `${minutes}m`
  return `${seconds}s`
}
