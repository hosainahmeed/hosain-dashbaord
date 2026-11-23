type UploadProgressProps = { percent: number }

export function UploadProgress({ percent }: UploadProgressProps) {
  return (
    <div className="flex w-full max-w-40 flex-col items-center gap-2" role="status">
      <span className="text-[13px] font-medium text-text-2">Uploading {percent}%</span>
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-fill-hover"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label="Upload progress"
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-150"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
