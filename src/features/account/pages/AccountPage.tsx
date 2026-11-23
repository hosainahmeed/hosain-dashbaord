import { LogOut } from 'lucide-react'
import { Button, Card, Field, Input, PageHeader } from '@/components/ui'
import { ChangePasswordForm } from '@/features/account/components/ChangePasswordForm'
import { useGetMeQuery } from '@/features/auth/api'
import { useSession } from '@/features/auth/use-session'

export function AccountPage() {
  const { data: admin } = useGetMeQuery()
  const { signOut } = useSession()

  return (
    <>
      <PageHeader
        title="Account"
        description="Your admin sign-in"
        actions={
          <Button variant="ghost" icon={<LogOut className="size-4" />} onClick={signOut}>
            <span className="sr-only sm:not-sr-only">Sign out</span>
          </Button>
        }
      />
      <div className="flex flex-col gap-4">
        <Card title="Admin" description="Name and email are set on the server.">
          <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
            <Field label="Name">
              <Input value={admin?.name ?? ''} readOnly />
            </Field>
            <Field label="Email">
              <Input value={admin?.email ?? ''} readOnly />
            </Field>
          </div>
        </Card>
        <ChangePasswordForm />
      </div>
    </>
  )
}
