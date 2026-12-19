import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'

import { caseStudies } from '@/data/case-studies'
import type { CaseStudy } from '@/types/content'
import { CaseCta } from '@/components/case-studies'
import { frame, PageHeader } from '@/components/ui/layout'
import { DashList } from '@/components/ui/list'

interface Metric {
  label: string
  before: string
  after: string
}

/** Results written as "Label: before → after" become rows in a before/after table. */
function splitResults(results: string[]) {
  const metrics: Metric[] = []
  const notes: string[] = []
  for (const result of results) {
    const match = result.match(/^(.+?):\s*(.+?)\s*→\s*(.+)$/)
    if (match) metrics.push({ label: match[1], before: match[2], after: match[3] })
    else notes.push(result)
  }
  return { metrics, notes }
}

/** One labelled row of the spec sheet: label in the margin, content beside it. */
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-10 gap-y-3 border-t border-border py-8 *:min-w-0 lg:grid-cols-[10rem_1fr]">
      <h3 className="eyebrow pt-0.5">{label}</h3>
      <div>{children}</div>
    </div>
  )
}

function MetricsTable({ metrics, caption }: { metrics: Metric[]; caption: string }) {
  return (
    <div className="overflow-x-auto rounded-md border border-border">
      <table className="w-full min-w-md border-collapse text-left text-[0.9375rem]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-border bg-card">
            <th scope="col" className="eyebrow px-4 py-2.5 font-normal">
              Metric
            </th>
            <th scope="col" className="eyebrow px-4 py-2.5 text-right font-normal">
              Before
            </th>
            <th scope="col" className="eyebrow px-4 py-2.5 text-right font-normal">
              After
            </th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((metric) => (
            <tr key={metric.label} className="border-b border-border last:border-b-0">
              <th scope="row" className="px-4 py-3 font-normal text-foreground">
                {metric.label}
              </th>
              <td className="px-4 py-3 text-right font-mono text-[0.8125rem] whitespace-nowrap text-muted-foreground tabular">
                {metric.before}
              </td>
              <td className="px-4 py-3 text-right font-mono text-[0.8125rem] font-medium whitespace-nowrap text-accent-text tabular">
                {metric.after}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function StudyBody({ study }: { study: CaseStudy }) {
  const { metrics, notes } = splitResults(study.results)

  return (
    <article aria-label={study.navLabel} className="pb-16 sm:pb-24">
      {study.media?.map((item) =>
        item.type === 'image' ? (
          <figure key={item.src} className="mb-10">
            <div className="relative aspect-video overflow-hidden rounded-md border border-border bg-muted">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 48rem, 100vw"
                className="object-cover"
              />
            </div>
            {item.caption && <figcaption className="mt-2 text-sm text-muted-foreground">{item.caption}</figcaption>}
          </figure>
        ) : null
      )}

      <Row label="Context">
        <p className="prose-body">{study.context}</p>
      </Row>

      <Row label="The problem">
        <DashList items={study.problem} className="max-w-[68ch]" />
      </Row>

      <Row label="Constraints">
        <DashList items={study.constraints} className="max-w-[68ch]" />
      </Row>

      <Row label="How it was solved">
        <ol className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-2.75 before:w-px before:bg-border">
          {study.approach.map((phase, i) => (
            <li key={phase.title} className="relative grid grid-cols-[1.5rem_1fr] gap-x-4">
              <span
                aria-hidden="true"
                className="relative z-10 mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-border-strong bg-background font-mono text-[0.625rem] text-foreground tabular"
              >
                {i + 1}
              </span>
              <div>
                <p className="eyebrow mb-1">{phase.phase}</p>
                <h4 className="font-semibold text-foreground">{phase.title}</h4>
                <p className="prose-body mt-2 text-[0.9375rem]">{phase.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Row>

      <Row label="Outcomes">
        <div className="space-y-6">
          {metrics.length > 0 && <MetricsTable metrics={metrics} caption={`Measured results: ${study.title}`} />}
          {notes.length > 0 && <DashList items={notes} className="max-w-[68ch] [&_li]:text-foreground" />}
        </div>
      </Row>

      {study.nextSteps && (
        <Row label="Next steps">
          <p className="prose-body">{study.nextSteps}</p>
        </Row>
      )}
    </article>
  )
}

/** Previous and next case studies, so readers can move through them in order. */
function Pager({ index }: { index: number }) {
  const links = [
    { study: caseStudies[index - 1], label: 'Previous' },
    { study: caseStudies[index + 1], label: 'Next' },
  ]
  return (
    <nav
      aria-label="More case studies"
      className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2"
    >
      {links.map(({ study, label }) =>
        study ? (
          <Link
            key={label}
            href={`/case-studies/${study.id}`}
            className="group block bg-background p-5 transition-colors hover:bg-card sm:last:text-right"
          >
            <span className="eyebrow block">{label}</span>
            <span className="mt-1.5 block font-medium text-foreground group-hover:text-accent-text">
              {study.navLabel}
            </span>
          </Link>
        ) : (
          <span key={label} aria-hidden="true" className="hidden bg-background sm:block" />
        )
      )}
    </nav>
  )
}

export default function Study({ study }: { study: CaseStudy }) {
  const index = caseStudies.findIndex((s) => s.id === study.id)
  return (
    <div className={`${frame} pt-10`}>
      <Link
        href="/case-studies"
        className="group mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft size={14} aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5" />
        All case studies
      </Link>
      <PageHeader
        index={`Case ${String(index + 1).padStart(2, '0')}`}
        label={study.navLabel}
        title={study.title}
        lead={study.outcome}
      />
      <StudyBody study={study} />
      <Pager index={index} />
      <CaseCta />
    </div>
  )
}
