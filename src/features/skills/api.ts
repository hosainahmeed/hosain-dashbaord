import { applyOrder, baseApi, unwrap, type ApiResponse } from '@/app/base-api'
import type { Skill, SkillInput } from '@/features/skills/types'

const LIST = { type: 'Skill' as const, id: 'LIST' }

export const skillsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSkills: build.query<Skill[], void>({
      query: () => '/skills/admin/all',
      transformResponse: (response: ApiResponse<Skill[]>) => unwrap(response) ?? [],
      providesTags: [LIST],
    }),
    createSkill: build.mutation<Skill, SkillInput>({
      query: (body) => ({ url: '/skills', method: 'POST', body }),
      transformResponse: (response: ApiResponse<Skill>) => unwrap(response),
      invalidatesTags: [LIST, 'Overview'],
    }),
    updateSkill: build.mutation<Skill, { id: string; body: SkillInput }>({
      query: ({ id, body }) => ({ url: `/skills/${id}`, method: 'PATCH', body }),
      transformResponse: (response: ApiResponse<Skill>) => unwrap(response),
      async onQueryStarted({ id, body }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          skillsApi.util.updateQueryData('getSkills', undefined, (draft) => {
            const item = draft.find((entry) => entry._id === id)
            if (item) Object.assign(item, body)
          }),
        )
        queryFulfilled.catch(patch.undo)
      },
      invalidatesTags: (_result, error) => (error ? [LIST] : []),
    }),
    deleteSkill: build.mutation<null, string>({
      query: (id) => ({ url: `/skills/${id}`, method: 'DELETE' }),
      transformResponse: () => null,
      invalidatesTags: [LIST, 'Overview'],
    }),
    reorderSkills: build.mutation<null, string[]>({
      query: (ids) => ({ url: '/skills/reorder', method: 'PATCH', body: { ids } }),
      transformResponse: () => null,
      async onQueryStarted(ids, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          skillsApi.util.updateQueryData('getSkills', undefined, (draft) => {
            applyOrder(draft, ids)
          }),
        )
        queryFulfilled.catch(patch.undo)
      },
    }),
  }),
})

export const {
  useGetSkillsQuery,
  useCreateSkillMutation,
  useUpdateSkillMutation,
  useDeleteSkillMutation,
  useReorderSkillsMutation,
} = skillsApi
