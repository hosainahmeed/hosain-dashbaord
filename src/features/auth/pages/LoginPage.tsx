import { zodResolver } from '@hookform/resolvers/zod'
import { CircleAlert } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAppSelector } from '@/app/store'
import { BrandMark } from '@/components/layout/BrandMark'
import { Button, Field, Input, PasswordInput } from '@/components/ui'
import { useLoginMutation } from '@/features/auth/api'
import { loginSchema, type LoginValues } from '@/features/auth/schemas'
import { selectToken } from '@/features/auth/slice'
import { useSession } from '@/features/auth/use-session'
import { errorStatus, getErrorMessage } from '@/lib/errors'

function redirectTarget(state: unknown): string {
  const from = (state as { from?: unknown } | null)?.from
  return typeof from === 'string' && from.startsWith('/') && !from.startsWith('/login') ? from : '/'
}

export function LoginPage() {
  const token = useAppSelector(selectToken)
  const location = useLocation()
  const navigate = useNavigate()
  const { signIn } = useSession()
  const [login, { isLoading, error }] = useLoginMutation()
  const target = redirectTarget(location.state)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '' } })

  if (token) return <Navigate to={target} replace />

  const onSubmit = handleSubmit(async (values) => {
    try {
      const result = await login(values).unwrap()
      signIn(result)
      navigate(target, { replace: true })
    } catch {
      /* error is rendered from the mutation state */
    }
  })

  const message = !error
    ? null
    : errorStatus(error) === 401
      ? 'That email and password don’t match.'
      : getErrorMessage(error)

  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-10">
      <div className="w-full max-w-[400px]">
        <div className="mb-8 text-center">
          <BrandMark className="text-[28px]" />
          <p className="mt-3 text-[15px] text-text-3">Sign in to manage your portfolio.</p>
        </div>
        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5 rounded-[20px] bg-surface p-6 sm:p-8">
          {message && (
            <div role="alert" className="flex items-start gap-2.5 rounded-[12px] bg-danger/10 px-4 py-3 text-[14px] text-danger">
              <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{message}</span>
            </div>
          )}
          <Field label="Email" error={errors.email?.message}>
            <Input type="email" autoComplete="username" autoFocus inputMode="email" {...register('email')} />
          </Field>
          <Field label="Password" error={errors.password?.message}>
            <PasswordInput autoComplete="current-password" {...register('password')} />
          </Field>
          <Button type="submit" variant="primary" loading={isLoading} fullWidth className="mt-1">
            Sign in
          </Button>
        </form>
      </div>
    </main>
  )
}
