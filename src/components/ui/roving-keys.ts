import type { KeyboardEvent } from 'react'

export function rovingKeyHandler<T>(values: readonly T[], current: T, onSelect: (value: T) => void) {
  return (event: KeyboardEvent<HTMLElement>) => {
    const index = values.indexOf(current)
    let next = index
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % values.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + values.length) % values.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = values.length - 1
    else return
    event.preventDefault()
    onSelect(values[next])
    const container = event.currentTarget
    requestAnimationFrame(() => {
      container.querySelectorAll<HTMLElement>('[data-roving]')[next]?.focus()
    })
  }
}
