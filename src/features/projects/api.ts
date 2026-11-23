import { applyOrder, baseApi, unwrap, type ApiResponse } from '@/app/base-api'
import type { Project, ProjectInput } from '@/features/projects/types'

export const projectsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProjects: build.query<Project[], void>({
      query: () => '/projects/admin/all',
      transformResponse: (response: ApiResponse<Project[]>) => unwrap(response) ?? [],
      providesTags: (result) => [
        { type: 'Project', id: 'LIST' },
        ...(result ?? []).map((project) => ({ type: 'Project' as const, id: project._id })),
      ],
    }),
    getProject: build.query<Project, string>({
      query: (id) => `/projects/admin/${id}`,
      transformResponse: (response: ApiResponse<Project>) => unwrap(response),
      providesTags: (_result, _error, id) => [{ type: 'Project', id }],
    }),
    createProject: build.mutation<Project, ProjectInput>({
      query: (body) => ({ url: '/projects', method: 'POST', body }),
      transformResponse: (response: ApiResponse<Project>) => unwrap(response),
      async onQueryStarted(_body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          dispatch(projectsApi.util.upsertQueryData('getProject', data._id, data))
        } catch {
          /* the caller shows the error */
        }
      },
      invalidatesTags: [{ type: 'Project', id: 'LIST' }, 'Overview'],
    }),
    updateProject: build.mutation<Project, { id: string; body: ProjectInput }>({
      query: ({ id, body }) => ({ url: `/projects/${id}`, method: 'PATCH', body }),
      transformResponse: (response: ApiResponse<Project>) => unwrap(response),
      async onQueryStarted({ id, body }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          projectsApi.util.updateQueryData('getProjects', undefined, (draft) => {
            const project = draft.find((item) => item._id === id)
            if (project) Object.assign(project, body)
          }),
        )
        try {
          const { data } = await queryFulfilled
          dispatch(projectsApi.util.upsertQueryData('getProject', id, data))
        } catch {
          patch.undo()
        }
      },
      invalidatesTags: (_result, error) => (error ? [{ type: 'Project', id: 'LIST' }] : ['Overview']),
    }),
    deleteProject: build.mutation<null, string>({
      query: (id) => ({ url: `/projects/${id}`, method: 'DELETE' }),
      transformResponse: () => null,
      invalidatesTags: [{ type: 'Project', id: 'LIST' }, 'Overview'],
    }),
    reorderProjects: build.mutation<null, string[]>({
      query: (ids) => ({ url: '/projects/reorder', method: 'PATCH', body: { ids } }),
      transformResponse: () => null,
      async onQueryStarted(ids, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          projectsApi.util.updateQueryData('getProjects', undefined, (draft) => {
            applyOrder(draft, ids)
          }),
        )
        try {
          await queryFulfilled
        } catch {
          patch.undo()
        }
      },
    }),
  }),
})

export const {
  useGetProjectsQuery,
  useGetProjectQuery,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
  useReorderProjectsMutation,
} = projectsApi
