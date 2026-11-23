import { useParams } from 'react-router-dom'
import { Card, ErrorState, FormSkeleton, LinkButton, PageHeader } from '@/components/ui'
import { useGetProjectQuery } from '@/features/projects/api'
import { ProjectEditor } from '@/features/projects/components/editor/ProjectEditor'
import { errorStatus } from '@/lib/errors'

export function ProjectEditorPage() {
  const { id } = useParams()
  const { data, error, isLoading, isFetching, refetch } = useGetProjectQuery(id ?? '', {
    skip: !id,
    refetchOnMountOrArgChange: true,
  })

  if (!id) return <ProjectEditor key="new" project={null} />

  if (isLoading || (!data && isFetching)) {
    return (
      <>
        <PageHeader title="Edit project" backTo={{ to: '/projects', label: 'Back to projects' }} />
        <FormSkeleton sections={[5, 1, 2, 2]} />
      </>
    )
  }

  if (error || !data) {
    const missing = errorStatus(error) === 404
    return (
      <>
        <PageHeader title="Edit project" backTo={{ to: '/projects', label: 'Back to projects' }} />
        <Card>
          {missing ? (
            <ErrorState title="Project not found" error={error} />
          ) : (
            <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
          )}
          {missing && (
            <div className="flex justify-center pb-8">
              <LinkButton to="/projects">Back to projects</LinkButton>
            </div>
          )}
        </Card>
      </>
    )
  }

  return <ProjectEditor key={data._id} project={data} />
}
