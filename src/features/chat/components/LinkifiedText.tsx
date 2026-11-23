const URL_PATTERN = /\b(?:https?:\/\/|www\.)[^\s<>"]+/gi
const TRAILING = /[).,!?:;'\]]+$/

type LinkifiedTextProps = { text: string; linkClassName: string }

export function LinkifiedText({ text, linkClassName }: LinkifiedTextProps) {
  const parts: (string | { href: string; label: string })[] = []
  let cursor = 0
  for (const match of text.matchAll(URL_PATTERN)) {
    const raw = match[0]
    const label = raw.replace(TRAILING, '')
    const start = match.index
    if (start > cursor) parts.push(text.slice(cursor, start))
    parts.push({ href: label.startsWith('www.') ? `https://${label}` : label, label })
    cursor = start + label.length
  }
  if (cursor < text.length) parts.push(text.slice(cursor))

  return (
    <>
      {parts.map((part, index) =>
        typeof part === 'string' ? (
          part
        ) : (
          <a key={index} href={part.href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
            {part.label}
          </a>
        ),
      )}
    </>
  )
}
