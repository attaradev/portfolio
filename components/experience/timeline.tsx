import { employerSpan, formatPeriod, isCurrent } from '@/data/experience'
import type { Employer, Role } from '@/types/content'
import { DashList } from '@/components/ui/list'
import { cn } from '@/lib/utils'

interface SkillChipProps {
  skill: string
  active: boolean
  onToggle: (skill: string) => void
  title?: string
}

/** Toggle button for filtering roles by skill. */
export function SkillChip({ skill, active, onToggle, title }: SkillChipProps) {
  return (
    <button
      type="button"
      onClick={() => onToggle(skill)}
      aria-pressed={active}
      data-slot="skill-chip"
      data-state={active ? 'on' : 'off'}
      title={title}
      className={cn(
        'rounded-xs border px-1.5 py-0.5 font-mono text-eyebrow/4 transition-colors',
        active
          ? 'border-foreground bg-foreground text-background'
          : 'border-border text-muted-foreground hover:border-border-strong hover:text-foreground'
      )}
    >
      {skill}
    </button>
  )
}

interface FilterProps {
  selectedSkill: string | null
  onToggleSkill: (skill: string) => void
}

/** Left column: the dates (one role's, or the whole time at the employer), type and current marker. */
function EntryMeta({ period, employmentType, current }: { period: string; employmentType?: string; current: boolean }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 lg:flex-col lg:gap-1.5">
      <span className="font-mono text-[0.8125rem] text-foreground tabular-nums">{period}</span>
      {employmentType && <span className="eyebrow">{employmentType}</span>}
      {current && (
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] text-accent-text">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          Current
        </span>
      )}
    </div>
  )
}

function CompanyLine({ employer, className }: { employer: Employer; className?: string }) {
  return (
    <p className={cn('text-muted-foreground', className)}>
      {employer.company}
      {employer.via && <span className="text-faint"> · via {employer.via}</span>}
    </p>
  )
}

/** What a role involved: summary, verified impact, highlights and the skills used. */
function RoleBody({ role, company, selectedSkill, onToggleSkill }: FilterProps & { role: Role; company: string }) {
  return (
    <>
      <p className="mt-4 prose-body">{role.description}</p>
      {role.impact && (
        <p className="mt-5 max-w-[68ch] border-l-2 border-accent pl-4 leading-relaxed font-medium text-foreground">
          {role.impact}
        </p>
      )}
      {role.highlights.length > 0 && (
        <DashList items={role.highlights} className="mt-5 max-w-[68ch] text-[0.9375rem]" />
      )}
      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`Skills used as ${role.title} at ${company}`}>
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
    </>
  )
}

/** Several roles at one employer: the company once, then each role down a rule, newest first. */
function RoleSteps({ employer, ...filter }: FilterProps & { employer: Employer }) {
  return (
    <>
      <h2 className="text-xl font-semibold tracking-[-0.015em] text-foreground">{employer.company}</h2>
      {employer.via && <p className="mt-1 text-faint">via {employer.via}</p>}
      <ol className="mt-6 space-y-10 border-l border-border pl-6">
        {employer.roles.map((role) => (
          <li key={`${role.title}-${role.start}`} className="relative">
            <span
              aria-hidden="true"
              className={cn(
                'absolute top-2 -left-[calc(1.75rem+0.5px)] size-2 rounded-full ring-4 ring-background',
                isCurrent(role) ? 'bg-accent' : 'bg-border-strong'
              )}
            />
            <h3 className="text-lg font-semibold tracking-[-0.01em] text-foreground">{role.title}</h3>
            <p className="mt-1 font-mono text-[0.8125rem] text-muted-foreground tabular-nums">{formatPeriod(role)}</p>
            <RoleBody role={role} company={employer.company} {...filter} />
          </li>
        ))}
      </ol>
    </>
  )
}

/** One employer on the timeline. A single role reads as before; several show the progression. */
export function EmployerEntry({ employer, ...filter }: FilterProps & { employer: Employer }) {
  const [first] = employer.roles
  const single = employer.roles.length === 1
  return (
    <li className="grid gap-x-12 gap-y-4 border-b border-border py-10 lg:grid-cols-[11rem_1fr]">
      <EntryMeta
        period={single ? formatPeriod(first) : employerSpan(employer)}
        employmentType={employer.employmentType}
        current={employer.roles.some(isCurrent)}
      />
      <article>
        {single ? (
          <>
            <h2 className="text-xl font-semibold tracking-[-0.015em] text-foreground">{first.title}</h2>
            <CompanyLine employer={employer} className="mt-1" />
            <RoleBody role={first} company={employer.company} {...filter} />
          </>
        ) : (
          <RoleSteps employer={employer} {...filter} />
        )}
      </article>
    </li>
  )
}
