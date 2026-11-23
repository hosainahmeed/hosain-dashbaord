import { ImagePlus, RefreshCw, Trash2 } from 'lucide-react'
import { DropZone } from '@/components/ui/DropZone'
import { IconButton } from '@/components/ui/IconButton'
import { UploadProgress } from '@/components/ui/UploadProgress'
import type { UploadFolder } from '@/features/uploads/types'
import { useUpload } from '@/features/uploads/use-upload'
import { acceptFor, hintFor } from '@/features/uploads/validate'
import { cn } from '@/lib/cn'
import { openFilePicker } from '@/lib/file-picker'

type ImageUploadProps = {
  value?: string
  onChange: (url: string) => void
  folder: UploadFolder
  label: string
  shape?: 'square' | 'wide' | 'round'
  className?: string
}

const SHAPES = {
  square: 'aspect-square w-32',
  round: 'aspect-square w-32 rounded-full',
  wide: 'aspect-[1.91/1] w-full',
}

export function ImageUpload({ value, onChange, folder, label, shape = 'square', className }: ImageUploadProps) {
  const { upload, progress, uploading, error } = useUpload(folder, 'image')
  const accept = acceptFor('image')

  const handleFile = async (file: File) => {
    const result = await upload(file)
    if (result) onChange(result.url)
  }

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {value && !uploading ? (
        <div className="flex flex-wrap items-end gap-3">
          <div className={cn('overflow-hidden rounded-[16px] bg-fill', SHAPES[shape])}>
            <img src={value} alt={label} className="size-full object-cover" />
          </div>
          <div className="flex gap-1">
            <IconButton
              variant="secondary"
              label={`Replace ${label.toLowerCase()}`}
              icon={<RefreshCw className="size-4" />}
              onClick={() => openFilePicker(accept, handleFile)}
            />
            <IconButton
              variant="danger"
              label={`Remove ${label.toLowerCase()}`}
              icon={<Trash2 className="size-4" />}
              onClick={() => onChange('')}
            />
          </div>
        </div>
      ) : (
        <DropZone
          accept={accept}
          label={`Upload ${label.toLowerCase()}`}
          disabled={uploading}
          onFiles={([file]) => handleFile(file)}
          className={cn('min-h-32 px-4 py-5', shape === 'wide' ? 'w-full' : 'w-full sm:w-72')}
        >
          {uploading ? (
            <UploadProgress percent={progress ?? 0} />
          ) : (
            <>
              <ImagePlus className="size-5 text-text-3" aria-hidden="true" />
              <span className="text-[14px] font-medium text-text">Drop an image or click to upload</span>
              <span className="text-[12px] text-text-3">{hintFor('image')}</span>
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
