import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAppSelector } from '@/app/store'
import { Splash } from '@/components/layout/Splash'
import { Button, ErrorState } from '@/components/ui'
import { useGetMeQuery } from '@/features/auth/api'
import { selectToken } from '@/features/auth/slice'
import { useSession } from '@/features/auth/use-session'

export function RequireAuth() {
  const token = useAppSelector(selectToken)
  const location = useLocation()
  const { signOut } = useSession()
  const { data, error, isFetching, refetch } = useGetMeQuery(undefined, { skip: !token })

  if (!token) {
    return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />
  }

  if (data) return <Outlet />

  if (error && !isFetching) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center px-4">
        <ErrorState title="Couldn’t verify your session" error={error} onRetry={refetch} />
        <Button variant="ghost" onClick={signOut}>
          Sign out
        </Button>
      </div>
    )
  }

  return <Splash />
}
