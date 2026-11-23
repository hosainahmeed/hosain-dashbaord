import { ChevronLeft, ChevronRight, ImagePlus, X } from 'lucide-react'
import { DropZone } from '@/components/ui/DropZone'
import { IconButton } from '@/components/ui/IconButton'
import { UploadProgress } from '@/components/ui/UploadProgress'
import type { UploadFolder } from '@/features/uploads/types'
import { useUpload } from '@/features/uploads/use-upload'
import { acceptFor, hintFor } from '@/features/uploads/validate'
import { moveItem } from '@/lib/array'

type MultiImageUploadProps = {
  value: string[]
  onChange: (urls: string[]) => void
  folder: UploadFolder
  label: string
}

export function MultiImageUpload({ value, onChange, folder, label }: MultiImageUploadProps) {
  const { upload, progress, uploading, error } = useUpload(folder, 'image')

  const handleFiles = async (files: File[]) => {
    const added: string[] = []
    for (const file of files) {
      const result = await upload(file)
      if (result) added.push(result.url)
    }
    if (added.length) onChange([...value, ...added])
  }

  return (
    <div className="flex flex-col gap-2">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {value.map((url, index) => (
          <li key={`${url}-${index}`} className="group relative overflow-hidden rounded-[16px] bg-fill">
            <img src={url} alt={`${label} ${index + 1}`} className="aspect-[9/16] w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/70 to-transparent p-1.5">
              <span className="flex">
                <IconButton
                  small
                  label={`Move ${label.toLowerCase()} ${index + 1} earlier`}
                  icon={<ChevronLeft className="size-4" />}
                  disabled={index === 0}
                  onClick={() => onChange(moveItem(value, index, index - 1))}
                  className="text-white hover:bg-white/15"
                />
                <IconButton
                  small
                  label={`Move ${label.toLowerCase()} ${index + 1} later`}
                  icon={<ChevronRight className="size-4" />}
                  disabled={index === value.length - 1}
                  onClick={() => onChange(moveItem(value, index, index + 1))}
                  className="text-white hover:bg-white/15"
                />
              </span>
              <IconButton
                small
                label={`Remove ${label.toLowerCase()} ${index + 1}`}
                icon={<X className="size-4" />}
                onClick={() => onChange(value.filter((_, i) => i !== index))}
                className="text-white hover:bg-white/15"
              />
            </div>
          </li>
        ))}
        <li>
          <DropZone
            accept={acceptFor('image')}
            multiple
            label={`Add ${label.toLowerCase()}`}
            disabled={uploading}
            onFiles={handleFiles}
            className="aspect-[9/16] w-full px-3"
          >
            {uploading ? (
              <UploadProgress percent={progress ?? 0} />
            ) : (
              <>
                <ImagePlus className="size-5 text-text-3" aria-hidden="true" />
                <span className="text-[13px] font-medium text-text">Add images</span>
                <span className="text-[12px] text-text-3">{hintFor('image')}</span>
              </>
            )}
          </DropZone>
        </li>
      </ul>
      {error && (
        <p className="text-[13px] text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
