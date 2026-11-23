import { ExternalLink, FileText, RefreshCw, Trash2, Upload } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { DropZone } from '@/components/ui/DropZone'
import { UploadProgress } from '@/components/ui/UploadProgress'
import type { UploadFolder } from '@/features/uploads/types'
import { useUpload } from '@/features/uploads/use-upload'
import { acceptFor, hintFor } from '@/features/uploads/validate'
import { openFilePicker } from '@/lib/file-picker'

type FileUploadProps = {
  value?: string
  onChange: (url: string) => void
  folder: UploadFolder
  label: string
}

const fileNameFrom = (url: string) => decodeURIComponent(url.split('/').pop()?.split('?')[0] ?? 'file')

export function FileUpload({ value, onChange, folder, label }: FileUploadProps) {
  const { upload, progress, uploading, error } = useUpload(folder, 'pdf')
  const accept = acceptFor('pdf')

  const handleFile = async (file: File) => {
    const result = await upload(file)
    if (result) onChange(result.url)
  }

  return (
    <div className="flex flex-col gap-2">
      {value && !uploading ? (
        <div className="flex flex-col gap-3 rounded-[16px] bg-fill p-4 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <FileText className="size-5 shrink-0 text-accent" aria-hidden="true" />
            <a
              href={value}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-w-0 items-center gap-1.5 text-[14px] font-medium text-text hover:text-accent"
            >
              <span className="truncate">{fileNameFrom(value)}</span>
              <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
          <div className="flex gap-2">
            <Button icon={<RefreshCw className="size-4" />} onClick={() => openFilePicker(accept, handleFile)}>
              Replace
            </Button>
            <Button variant="danger" icon={<Trash2 className="size-4" />} onClick={() => onChange('')}>
              Remove
            </Button>
          </div>
        </div>
      ) : (
        <DropZone
          accept={accept}
          label={`Upload ${label.toLowerCase()}`}
          disabled={uploading}
          onFiles={([file]) => handleFile(file)}
          className="min-h-28 w-full px-4 py-5"
        >
          {uploading ? (
            <UploadProgress percent={progress ?? 0} />
          ) : (
            <>
              <Upload className="size-5 text-text-3" aria-hidden="true" />
              <span className="text-[14px] font-medium text-text">Drop a PDF or click to upload</span>
              <span className="text-[12px] text-text-3">{hintFor('pdf')}</span>
            </>
          )}
        </DropZone>
      )}
      {error && (
        <p className="text-[13px] text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
