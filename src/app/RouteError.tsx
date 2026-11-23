import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { Button, LinkButton } from '@/components/ui'

export function RouteError() {
  const error = useRouteError()
  const chunkFailed = error instanceof Error && /dynamically imported module|Importing a module script/i.test(error.message)
  const title = isRouteErrorResponse(error) && error.status === 404 ? 'Page not found' : 'Something went wrong'
  const message = chunkFailed
    ? 'A new version of the dashboard is available. Reload to continue.'
    : 'This page hit an unexpected error. Reloading usually fixes it.'

  return (
    <div role="alert" className="flex min-h-[70dvh] flex-col items-center justify-center px-6 text-center">
      <h1 className="page-title text-[28px]">{title}</h1>
      <p className="mt-2 max-w-sm text-[15px] leading-6 text-text-3">{message}</p>
      <div className="mt-6 flex gap-2">
        <Button variant="primary" onClick={() => window.location.reload()}>
          Reload
        </Button>
        <LinkButton to="/" variant="ghost">
          Go to overview
        </LinkButton>
      </div>
    </div>
  )
}
