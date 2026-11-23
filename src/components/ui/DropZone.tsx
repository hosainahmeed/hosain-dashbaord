import { useRef, useState, type DragEvent, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

type DropZoneProps = {
  accept: string
  multiple?: boolean
  disabled?: boolean
  label: string
  onFiles: (files: File[]) => void
  className?: string
  children: ReactNode
}

export function DropZone({ accept, multiple, disabled, label, onFiles, className, children }: DropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  const handleDrop = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault()
    setDragging(false)
    if (disabled) return
    const files = Array.from(event.dataTransfer.files)
    if (files.length) onFiles(multiple ? files : files.slice(0, 1))
  }

  return (
    <>
      <button
        type="button"
        aria-label={label}
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => {
          event.preventDefault()
          if (!disabled) setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          'flex flex-col items-center justify-center gap-2 rounded-[16px] bg-fill text-center transition-[background-color,outline-color] duration-150',
          'outline-2 outline-dashed outline-transparent -outline-offset-2 hover:bg-fill-hover disabled:opacity-60',
          dragging && 'bg-accent/10 outline-accent',
          className,
        )}
      >
        {children}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        tabIndex={-1}
        onChange={(event) => {
          const files = Array.from(event.target.files ?? [])
          event.target.value = ''
          if (files.length) onFiles(files)
        }}
      />
    </>
  )
}
