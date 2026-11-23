import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button, Card, Field, PasswordInput, useToast } from '@/components/ui'
import { changePasswordSchema, type ChangePasswordValues } from '@/features/account/schemas'
import { useChangePasswordMutation } from '@/features/auth/api'
import { applyFieldErrors, errorStatus, getErrorMessage } from '@/lib/errors'

const EMPTY: ChangePasswordValues = { currentPassword: '', newPassword: '', confirmPassword: '' }

export function ChangePasswordForm() {
  const toast = useToast()
  const [changePassword, { isLoading }] = useChangePasswordMutation()
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ChangePasswordValues>({ resolver: zodResolver(changePasswordSchema), defaultValues: EMPTY })

  const onSubmit = handleSubmit(async ({ currentPassword, newPassword }) => {
    try {
      await changePassword({ currentPassword, newPassword }).unwrap()
      reset(EMPTY)
      toast.success('Password changed')
    } catch (error) {
      const mapped = applyFieldErrors(error, setError, ['currentPassword', 'newPassword'])
      const status = errorStatus(error)
      if (!mapped && (status === 400 || status === 401)) {
        setError('currentPassword', {
          type: 'server',
          message: status === 401 ? 'Current password is incorrect' : getErrorMessage(error),
        })
      } else if (!mapped) {
        toast.error(getErrorMessage(error, 'Couldn’t change your password.'))
      }
    }
  })

  return (
    <Card title="Change password" description="You’ll stay signed in on this device.">
      <form onSubmit={onSubmit} noValidate className="flex max-w-md flex-col gap-4">
        <Field label="Current password" error={errors.currentPassword?.message}>
          <PasswordInput autoComplete="current-password" {...register('currentPassword')} />
        </Field>
        <Field label="New password" helper="At least 8 characters." error={errors.newPassword?.message}>
          <PasswordInput autoComplete="new-password" {...register('newPassword')} />
        </Field>
        <Field label="Confirm new password" error={errors.confirmPassword?.message}>
          <PasswordInput autoComplete="new-password" {...register('confirmPassword')} />
        </Field>
        <Button type="submit" variant="primary" loading={isLoading} className="self-start">
          Update password
        </Button>
      </form>
    </Card>
  )
}
