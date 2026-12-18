'use client'

import { useMemo, useState } from 'react'
import { X } from 'lucide-react'

import { careerHighlights, focusAreas, experiences, experienceIntro } from '@/data/experience'
import type { Experience as Role } from '@/types/content'
import { ArrowNudge, ButtonLink } from '@/components/ui/button'
import { frame, PageHeader } from '@/components/ui/layout'
import { DashList } from '@/components/ui/list'
import { Eyebrow } from '@/components/ui/typography'
import ResumeDownloadButton from '@/components/resume/download'
import { cn } from '@/lib/utils'

const engagementList = [
  'Short architecture engagements for integrations and event-driven systems',
  'CI/CD and infrastructure automation, added without stopping delivery',
  'Design reviews and mentoring for growing teams',
]

const allSkills = Array.from(new Set(experiences.flatMap((exp) => exp.skills))).sort((a, b) => a.localeCompare(b))

interface SkillChipProps {
  skill: string
  active: boolean
  onToggle: (skill: string) => void
  title?: string
}

/** Toggle button for filtering roles by skill. */
function SkillChip({ skill, active, onToggle, title }: SkillChipProps) {
  return (
    <button
      type="button"
      onClick={() => onToggle(skill)}
      aria-pressed={active}
      data-slot="skill-chip"
      data-state={active ? 'on' : 'off'}
      title={title}
      className={cn(
        'rounded-xs border px-1.5 py-0.5 font-mono text-[0.6875rem] leading-4 transition-colors',
        active
          ? 'border-foreground bg-foreground text-background'
          : 'border-border text-muted-foreground hover:border-border-strong hover:text-foreground'
      )}
    >
      {skill}
    </button>
  )
}

function CareerHighlights() {
  return (
    <section
      aria-label="Career highlights"
      className="mb-16 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3"
    >
      {careerHighlights.map((item) => {
        const Icon = item.icon
        return (
          <div key={item.title} className="bg-background p-6">
            <Icon size={18} strokeWidth={1.75} className="text-accent-text" aria-hidden="true" />
            <h2 className="mt-4 font-semibold text-foreground">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          </div>
        )
      })}
    </section>
  )
}

function FilterSummary({ selectedSkill, matching }: { selectedSkill: string | null; matching: number }) {
  if (!selectedSkill) {
    return (
      <>
        <span className="font-medium text-foreground tabular">{experiences.length}</span> roles ·{' '}
        {focusAreas.slice(0, 3).join(' · ')}
      </>
    )
  }
  return (
    <>
      <span className="font-medium text-foreground tabular">{matching}</span> of {experiences.length} roles using{' '}
      <span className="font-medium text-foreground">{selectedSkill}</span>
    </>
  )
}

interface FilterBarProps {
  selectedSkill: string | null
  matching: number
  showFilters: boolean
  onToggleFilters: () => void
  onToggleSkill: (skill: string) => void
  onClear: () => void
}

/** Sticky bar with the result count, the active filter, and the skill picker. */
function FilterBar({ selectedSkill, matching, showFilters, onToggleFilters, onToggleSkill, onClear }: FilterBarProps) {
  return (
    <div className="sticky top-14 z-10 border-y border-border bg-background/90 py-3 backdrop-blur-md md:top-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          <FilterSummary selectedSkill={selectedSkill} matching={matching} />
        </p>
        <div className="flex items-center gap-2">
          {selectedSkill && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-accent/40 bg-accent-subtle px-2.5 text-[0.8125rem] text-foreground transition-colors hover:border-accent"
              aria-label={`Clear filter: ${selectedSkill}`}
            >
              {selectedSkill}
              <X size={13} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onToggleFilters}
            aria-expanded={showFilters}
            aria-controls="skill-filter-panel"
            data-state={showFilters ? 'open' : 'closed'}
            className="inline-flex h-8 items-center rounded-md border border-border-strong px-2.5 text-[0.8125rem] text-foreground transition-colors hover:bg-muted"
          >
            {showFilters ? 'Hide skills' : 'Filter by skill'}
          </button>
        </div>
      </div>

      {showFilters && (
        <div id="skill-filter-panel" className="page-enter mt-3 border-t border-border pt-3">
          <ul className="flex flex-wrap gap-1.5" aria-label="Skills">
            {allSkills.map((skill) => (
              <li key={skill}>
                <SkillChip skill={skill} active={selectedSkill === skill} onToggle={onToggleSkill} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function RolePeriod({ role }: { role: Role }) {
  const isCurrent = role.current ?? role.period.toLowerCase().includes('present')
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 lg:flex-col lg:gap-1.5">
      <span className="font-mono text-[0.8125rem] text-foreground tabular">{role.period}</span>
      {role.employmentType && <span className="eyebrow">{role.employmentType}</span>}
      {isCurrent && (
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] text-accent-text">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          Current
        </span>
      )}
    </div>
  )
}

function RoleEntry({
  role,
  selectedSkill,
  onToggleSkill,
}: {
  role: Role
  selectedSkill: string | null
  onToggleSkill: (skill: string) => void
}) {
  return (
    <li className="grid gap-x-12 gap-y-4 border-b border-border py-10 lg:grid-cols-[11rem_1fr]">
      <RolePeriod role={role} />
      <article>
        <h2 className="text-xl font-semibold tracking-[-0.015em] text-foreground">{role.title}</h2>
        <p className="mt-1 text-muted-foreground">{role.company}</p>
        <p className="prose-body mt-4">{role.description}</p>
        {role.impact && (
          <p className="mt-5 max-w-[68ch] border-l-2 border-accent pl-4 font-medium leading-relaxed text-foreground">
            {role.impact}
          </p>
        )}
        {role.highlights.length > 0 && (
          <DashList items={role.highlights} className="mt-5 max-w-[68ch] text-[0.9375rem]" />
        )}
        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`Skills used at ${role.company}`}>
          {role.skills.map((skill) => {
            const active = selectedSkill === skill
            return (
              <li key={skill}>
                <SkillChip
                  skill={skill}
                  active={active}
                  onToggle={onToggleSkill}
                  title={active ? 'Clear filter' : `Show roles using ${skill}`}
                />
              </li>
            )
          })}
        </ul>
      </article>
    </li>
  )
}

function Engagement() {
  return (
    <section
      aria-labelledby="next-chapter"
      className="reveal mb-20 grid gap-8 rounded-md border border-border bg-card p-6 sm:p-10 lg:grid-cols-2"
    >
      <div>
        <Eyebrow className="mb-3">Working together</Eyebrow>
        <h2 id="next-chapter" className="text-2xl font-semibold tracking-[-0.02em] text-balance text-foreground">
          Need help with a platform, or a system that has to stay up?
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          I help teams design systems, get releases moving again, and coach the engineers who will run them.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/contact">
            Get in touch
            <ArrowNudge />
          </ButtonLink>
          <ButtonLink href="mailto:mike@attara.dev?subject=Project%20enquiry" variant="secondary">
            Email me a brief
          </ButtonLink>
        </div>
      </div>
      <DashList items={engagementList} className="self-center text-[0.9375rem]" />
    </section>
  )
}

export default function Experience() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(false)

  const filteredExperiences = useMemo(
    () => (selectedSkill ? experiences.filter((exp) => exp.skills.includes(selectedSkill)) : experiences),
    [selectedSkill]
  )

  const toggleSkill = (skill: string) => setSelectedSkill((current) => (current === skill ? null : skill))
  const clearFilter = () => {
    setSelectedSkill(null)
    setShowFilters(false)
  }

  return (
    <div className={`${frame} pt-16 sm:pt-24`}>
      <PageHeader index="04" label="Experience" title="A career in systems that have to work." lead={experienceIntro}>
        <ResumeDownloadButton>
          Download resume <span className="font-mono text-[0.6875rem] opacity-70">PDF</span>
        </ResumeDownloadButton>
      </PageHeader>
      <CareerHighlights />
      <FilterBar
        selectedSkill={selectedSkill}
        matching={filteredExperiences.length}
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters((open) => !open)}
        onToggleSkill={toggleSkill}
        onClear={clearFilter}
      />
      <ol className="mb-20">
        {filteredExperiences.length === 0 ? (
          <li className="py-16 text-center text-muted-foreground">
            No roles found with the selected skill.{' '}
            <button type="button" onClick={clearFilter} className="link">
              Clear filter
            </button>
          </li>
        ) : (
          filteredExperiences.map((role) => (
            <RoleEntry
              key={`${role.company}-${role.period}`}
              role={role}
              selectedSkill={selectedSkill}
              onToggleSkill={toggleSkill}
            />
          ))
        )}
      </ol>
      <Engagement />
    </div>
  )
}
