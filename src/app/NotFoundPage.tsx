import { LinkButton, PageHeader } from '@/components/ui'

export function NotFoundPage() {
  return (
    <>
      <PageHeader title="Not found" />
      <div className="flex flex-col items-start rounded-[20px] bg-surface p-8 sm:p-12">
        <p className="page-title text-[56px] leading-none text-accent">404</p>
        <p className="mt-4 max-w-md text-[15px] leading-6 text-text-2">
          This page doesn’t exist. It may have been moved, or the link is mistyped.
        </p>
        <LinkButton to="/" variant="primary" className="mt-6">
          Back to overview
        </LinkButton>
      </div>
    </>
  )
}
