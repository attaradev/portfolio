import { projects, projectsIntro, externalContributions } from '@/data/projects'
import type { Project } from '@/types/content'
import { ArrowNudge, ButtonLink } from '@/components/ui/button'
import { frame, PageHeader, Section } from '@/components/ui/layout'
import { DashList } from '@/components/ui/list'
import { Eyebrow, Tag } from '@/components/ui/typography'
import { slugify } from '@/lib/utils'

function ProjectEntry({ project, index }: { project: Project; index: number }) {
  const id = slugify(project.name)
  return (
    <article
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid gap-x-12 gap-y-6 border-t border-border py-10 sm:py-12 lg:grid-cols-[13rem_1fr]"
    >
      {/* Metadata rail */}
      <div className="flex flex-col gap-5 lg:sticky lg:top-10 lg:self-start">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[0.6875rem] text-accent-text tabular">
            {String(index + 1).padStart(2, '0')}
          </span>
          {project.featured && <Tag className="border-accent/40 text-accent-text">Flagship</Tag>}
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm lg:grid-cols-1">
          <div>
            <dt className="eyebrow mb-1">Language</dt>
            <dd className="text-foreground">{project.language}</dd>
          </div>
          {project.packages && (
            <div>
              <dt className="eyebrow mb-1">Distribution</dt>
              <dd className="leading-relaxed text-foreground">{project.packages.join(' · ')}</dd>
            </div>
          )}
        </dl>
      </div>

      <div>
        <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-[1.75rem]">
          {project.name}
        </h2>
        <p className="mt-2 text-lg leading-snug text-foreground/80">{project.tagline}</p>
        <p className="prose-body mt-5">{project.description}</p>

        <div className="mt-6">
          <Eyebrow className="mb-3">Highlights</Eyebrow>
          <DashList items={project.highlights} className="max-w-[68ch] text-[0.9375rem]" />
        </div>

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`${project.name} topics`}>
          {project.tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <ButtonLink href={project.repoUrl} variant="secondary">
            Source on GitHub
            <ArrowNudge />
          </ButtonLink>
          {project.docsUrl && (
            <ButtonLink href={project.docsUrl} variant="ghost" className="ml-2">
              Documentation
              <ArrowNudge />
            </ButtonLink>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <div className={`${frame} pt-16 sm:pt-24`}>
      <PageHeader
        index="03"
        label="Projects"
        title="Open source I build and maintain."
        lead={projectsIntro.description}
      />

      <div className="pb-8">
        {projects.map((project, index) => (
          <ProjectEntry key={project.name} project={project} index={index} />
        ))}
      </div>

      <Section
        id="upstream"
        index="Upstream"
        title="Upstream contributions"
        description="Changes merged into projects I don't maintain."
      >
        <ul className="border-t border-border">
          {externalContributions.map((contribution) => (
            <li key={contribution.url} className="border-b border-border">
              <a
                href={contribution.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-x-8 gap-y-1.5 py-6 sm:grid-cols-[minmax(0,14rem)_1fr_auto]"
              >
                <span className="font-mono text-sm text-foreground transition-colors group-hover:text-accent-text">
                  {contribution.project}
                </span>
                <span className="leading-relaxed text-muted-foreground">{contribution.description}</span>
                <ArrowNudge className="hidden text-faint group-hover:text-foreground sm:block" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}
