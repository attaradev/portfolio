'use client'

import { useMemo, useState } from 'react'
import { X } from 'lucide-react'

import { allRoles, careerHighlights, employers, experienceIntro, focusAreas } from '@/data/experience'
import Years from '@/components/years'
import type { Employer } from '@/types/content'
import { EmployerEntry, SkillChip } from '@/components/experience/timeline'
import { ButtonGroup, ButtonLink } from '@/components/ui/button'
import { frame, PageHeader } from '@/components/ui/layout'
import { DashList } from '@/components/ui/list'
import { Eyebrow } from '@/components/ui/typography'
import ResumeDownloadButton from '@/components/resume/download'

const engagementList = [
  'Short architecture engagements for integrations and event-driven systems',
  'CI/CD and infrastructure automation, added without stopping delivery',
  'Design reviews and mentoring for growing teams',
]

const allSkills = Array.from(new Set(allRoles.flatMap((role) => role.skills))).sort((a, b) => a.localeCompare(b))

/** Each employer with only the roles using the skill; employers left with none drop out. */
function filterEmployers(skill: string | null): Employer[] {
  if (!skill) return employers
  return employers
    .map((employer) => ({ ...employer, roles: employer.roles.filter((role) => role.skills.includes(skill)) }))
    .filter((employer) => employer.roles.length > 0)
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
            <p className="mt-2 text-sm/relaxed text-muted-foreground">{item.description}</p>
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
        <span className="font-medium text-foreground tabular-nums">{allRoles.length}</span> roles at{' '}
        <span className="font-medium text-foreground tabular-nums">{employers.length}</span> companies ·{' '}
        {focusAreas.slice(0, 3).join(' · ')}
      </>
    )
  }
  return (
    <>
      <span className="font-medium text-foreground tabular-nums">{matching}</span> of {allRoles.length} roles using{' '}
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
        <div id="skill-filter-panel" className="mt-3 page-enter border-t border-border pt-3">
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

function Engagement() {
  return (
    <section
      aria-labelledby="next-chapter"
      className="mb-20 grid reveal gap-8 rounded-md border border-border bg-card p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr]"
    >
      <div>
        <Eyebrow className="mb-3">Working together</Eyebrow>
        <h2 id="next-chapter" className="text-2xl font-semibold tracking-[-0.02em] text-balance text-foreground">
          Need help with a platform, or a system that has to stay up?
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          I help teams design systems, get releases moving again, and coach the engineers who will run them.
        </p>
        <ButtonGroup>
          <ButtonLink href="/contact">Get in touch</ButtonLink>
          <ButtonLink href="mailto:mike@attara.dev?subject=Project%20enquiry" variant="secondary">
            Email a brief
          </ButtonLink>
        </ButtonGroup>
      </div>
      <DashList items={engagementList} className="self-center text-[0.9375rem]" />
    </section>
  )
}

export default function Experience() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(false)

  const shown = useMemo(() => filterEmployers(selectedSkill), [selectedSkill])
  const matching = shown.reduce((count, employer) => count + employer.roles.length, 0)

  const toggleSkill = (skill: string) => setSelectedSkill((current) => (current === skill ? null : skill))
  const clearFilter = () => {
    setSelectedSkill(null)
    setShowFilters(false)
  }

  return (
    <div className={`${frame} pt-10`}>
      <PageHeader
        label="Experience"
        title="A career in systems that have to work."
        lead={
          <>
            <Years /> {experienceIntro}
          </>
        }
        actions={<ResumeDownloadButton />}
      />
      <CareerHighlights />
      <FilterBar
        selectedSkill={selectedSkill}
        matching={matching}
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters((open) => !open)}
        onToggleSkill={toggleSkill}
        onClear={clearFilter}
      />
      <ol className="mb-20">
        {shown.length === 0 ? (
          <li className="py-16 text-center text-muted-foreground">
            No roles found with the selected skill.{' '}
            <button type="button" onClick={clearFilter} className="link">
              Clear filter
            </button>
          </li>
        ) : (
          shown.map((employer) => (
            <EmployerEntry
              key={employer.company}
              employer={employer}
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
