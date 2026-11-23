import { useMemo } from 'react'
import { useGetProjectsQuery } from '@/features/projects/api'

export type ProjectLookup = (slug: string) => { to: string; title: string }

export function useProjectLookup(): ProjectLookup {
  const { data } = useGetProjectsQuery()
  return useMemo(() => {
    const bySlug = new Map((data ?? []).map((project) => [project.slug, project]))
    return (slug: string) => {
      const project = bySlug.get(slug)
      return { to: project ? `/projects/${project._id}` : '/projects', title: project?.title ?? slug }
    }
  }, [data])
}
