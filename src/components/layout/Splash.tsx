export function Splash() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-bg" role="status" aria-label="Loading">
      <p className="page-title splash-pulse text-[28px] text-text">
        Hosain <span className="text-accent">·</span> Admin
      </p>
      <span className="sr-only">Checking your session…</span>
    </div>
  )
}
