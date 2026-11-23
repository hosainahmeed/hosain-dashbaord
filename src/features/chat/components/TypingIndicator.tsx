export function TypingIndicator({ name }: { name: string }) {
  return (
    <div role="status" className="flex items-center gap-1 self-start rounded-[18px] rounded-bl-[6px] bg-fill px-4 py-3.5">
      <span className="sr-only">{name} is typing</span>
      {[0, 1, 2].map((dot) => (
        <span
          key={dot}
          aria-hidden="true"
          className="typing-dot size-1.5 rounded-full bg-text-2"
          style={{ animationDelay: `${dot * 160}ms` }}
        />
      ))}
    </div>
  )
}
