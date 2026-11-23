import { ArrowUpRight } from 'lucide-react'
import { Card, ErrorState, FormSkeleton, LinkButton, PageHeader } from '@/components/ui'
import { useGetHeroQuery } from '@/features/profile/api'
import { ProfileForm } from '@/features/profile/components/ProfileForm'
import { SITE_URL } from '@/lib/env'

export function ProfilePage() {
  const { data, error, isLoading, isFetching, refetch } = useGetHeroQuery()

  return (
    <>
      <PageHeader
        title="Profile"
        description="Your hero section, stats, links and CV"
        actions={
          <LinkButton to={SITE_URL} external variant="ghost" icon={<ArrowUpRight className="size-4" />}>
            <span className="sr-only sm:not-sr-only">View site</span>
          </LinkButton>
        }
      />
      {isLoading ? (
        <FormSkeleton />
      ) : error ? (
        <Card>
          <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
        </Card>
      ) : (
        <ProfileForm hero={data ?? null} />
      )}
    </>
  )
}
