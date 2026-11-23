import { Card, ErrorState, FormSkeleton, PageHeader } from '@/components/ui'
import { useGetSettingsQuery } from '@/features/settings/api'
import { SettingsForm } from '@/features/settings/components/SettingsForm'

export function SettingsPage() {
  const { data, error, isLoading, isFetching, refetch } = useGetSettingsQuery()

  return (
    <>
      <PageHeader title="Settings" description="SEO, availability, contact, live chat and alerts" />
      {isLoading ? (
        <FormSkeleton sections={[4, 3, 1, 4, 3]} />
      ) : error ? (
        <Card>
          <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
        </Card>
      ) : (
        <SettingsForm settings={data ?? null} />
      )}
    </>
  )
}
