type SectionNavProps = { sections: { id: string; label: string }[] }

export function SectionNav({ sections }: SectionNavProps) {
  return (
    <nav aria-label="Editor sections" className="sticky top-28 hidden lg:block">
      <ul className="flex flex-col gap-0.5">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={(event) => {
                event.preventDefault()
                const target = document.getElementById(section.id)
                target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                target?.querySelector<HTMLElement>('input, textarea, select, button')?.focus({ preventScroll: true })
              }}
              className="flex min-h-10 items-center rounded-full px-4 text-[14px] font-medium text-text-3 transition-colors duration-150 hover:bg-fill hover:text-text"
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
