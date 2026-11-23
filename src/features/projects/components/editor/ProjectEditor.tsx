import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { Button, LinkButton, PageHeader, UnsavedChangesDialog, useUnsavedChanges } from '@/components/ui'
import { AppDetailsSection } from '@/features/projects/components/editor/AppDetailsSection'
import { BasicsSection } from '@/features/projects/components/editor/BasicsSection'
import { ContentSections } from '@/features/projects/components/editor/ContentSections'
import { LinksSection } from '@/features/projects/components/editor/LinksSection'
import { MediaSection } from '@/features/projects/components/editor/MediaSection'
import { OverviewSection } from '@/features/projects/components/editor/OverviewSection'
import { PublishingSection } from '@/features/projects/components/editor/PublishingSection'
import { SectionNav } from '@/features/projects/components/editor/SectionNav'
import { useSaveProject } from '@/features/projects/hooks/use-save-project'
import { projectSchema, projectToValues, type ProjectValues } from '@/features/projects/schemas'
import type { Project } from '@/features/projects/types'
import { projectPreviewUrl } from '@/lib/env'

const FORM_ID = 'project-form'

export function ProjectEditor({ project }: { project: Project | null }) {
  const navigate = useNavigate()
  const [slugLocked, setSlugLocked] = useState(Boolean(project?.slug))
  const form = useForm<ProjectValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: projectToValues(project),
  })
  const { isDirty } = form.formState
  const category = useWatch({ control: form.control, name: 'category' })
  const isMobile = category === 'Mobile'
  const { blocker, allowNextNavigation } = useUnsavedChanges(isDirty)
  const { save, saving } = useSaveProject(project, form)

  const sections = [
    { id: 'basics', label: 'Basics' },
    { id: 'overview', label: 'Overview' },
    { id: 'media', label: 'Media' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'case-study', label: 'Case study' },
    { id: 'links', label: 'Links' },
    ...(isMobile ? [{ id: 'app-details', label: 'App details' }] : []),
    { id: 'publishing', label: 'Publishing' },
  ]

  const submit = (close: boolean) =>
    form.handleSubmit(
      async (values) => {
        const saved = await save(values)
        if (!saved) return
        if (close) {
          allowNextNavigation()
          navigate('/projects')
        } else if (!project) {
          setSlugLocked(true)
          allowNextNavigation()
          navigate(`/projects/${saved._id}`, { replace: true })
        }
      },
      () => {
        requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
      },
    )

  return (
    <FormProvider {...form}>
      <PageHeader
        title={project ? project.title || 'Untitled project' : 'New project'}
        backTo={{ to: '/projects', label: 'Back to projects' }}
        actions={
          <>
            {project && (
              <LinkButton
                to={projectPreviewUrl(project.slug)}
                external
                variant="ghost"
                icon={<ArrowUpRight className="size-4" />}
                className="hidden md:inline-flex"
              >
                Preview
              </LinkButton>
            )}
            <Button onClick={submit(true)} disabled={saving} className="hidden sm:inline-flex">
              Save & close
            </Button>
            <Button type="submit" form={FORM_ID} variant="primary" loading={saving}>
              Save
            </Button>
          </>
        }
      />
      <div className="lg:grid lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-8">
        <div>
          <SectionNav sections={sections} />
        </div>
        <form
          id={FORM_ID}
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            void submit(false)(event)
          }}
          className="flex min-w-0 flex-col gap-4"
        >
          <BasicsSection slugLocked={slugLocked} onSlugEdited={() => setSlugLocked(true)} />
          <OverviewSection />
          <MediaSection />
          <ContentSections />
          <LinksSection />
          {isMobile && <AppDetailsSection />}
          <PublishingSection />
          <div className="flex justify-end gap-2 pt-2 sm:hidden">
            <Button onClick={submit(true)} disabled={saving}>
              Save & close
            </Button>
            <Button type="submit" variant="primary" loading={saving}>
              Save
            </Button>
          </div>
        </form>
      </div>
      <UnsavedChangesDialog blocker={blocker} />
    </FormProvider>
  )
}
