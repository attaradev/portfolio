import Image from 'next/image'
import type { ReactNode } from 'react'

import { caseStudiesIntro, caseStudies } from '@/data/case-studies'
import type { CaseStudy } from '@/types/content'
import { ArrowNudge, ButtonLink } from '@/components/ui/button'
import { frame, PageHeader } from '@/components/ui/layout'
import { DashList } from '@/components/ui/list'
import { Eyebrow } from '@/components/ui/typography'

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
    <div className="grid gap-x-10 gap-y-3 border-t border-border py-8 lg:grid-cols-[10rem_1fr]">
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

function CaseStudyArticle({ study, index }: { study: CaseStudy; index: number }) {
  const { metrics, notes } = splitResults(study.results)
  const number = String(index + 1).padStart(2, '0')

  return (
    <article
      id={study.id}
      aria-labelledby={`${study.id}-title`}
      className="reveal border-t-2 border-foreground pt-8 pb-16 sm:pb-24"
    >
      <header className="pb-10">
        <Eyebrow className="mb-5 flex items-center gap-3">
          <span className="text-accent-text">Case {number}</span>
          <span aria-hidden="true" className="h-px w-6 bg-border-strong" />
          <span>{study.navLabel}</span>
        </Eyebrow>
        <h2
          id={`${study.id}-title`}
          className="max-w-[24ch] text-[1.75rem] leading-tight font-semibold tracking-tight text-balance text-foreground sm:text-4xl"
        >
          {study.title}
        </h2>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-foreground/80 text-pretty">{study.outcome}</p>
      </header>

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

      <Row label="Problem">
        <DashList items={study.problem} className="max-w-[68ch]" />
      </Row>

      <Row label="Constraints">
        <DashList items={study.constraints} className="max-w-[68ch]" />
      </Row>

      <Row label="Role">
        <p className="prose-body">{study.role}</p>
      </Row>

      <Row label="Approach">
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

      <Row label="Results">
        <div className="space-y-6">
          {metrics.length > 0 && <MetricsTable metrics={metrics} caption={`Measured results: ${study.title}`} />}
          {notes.length > 0 && <DashList items={notes} className="max-w-[68ch] [&_li]:text-foreground" />}
        </div>
      </Row>

      {study.nextSteps && (
        <Row label="What I'd do next">
          <p className="prose-body">{study.nextSteps}</p>
        </Row>
      )}
    </article>
  )
}

export default function CaseStudies() {
  return (
    <div className={`${frame} page-enter pt-16 sm:pt-24`}>
      <PageHeader index="05" label="Case studies" title="Problems solved in depth." lead={caseStudiesIntro.description}>
        <nav aria-label="Case studies on this page" className="w-full">
          <ol className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3">
            {caseStudies.map((study, i) => (
              <li key={study.id} className="bg-background">
                <a href={`#${study.id}`} className="group block h-full p-4 transition-colors hover:bg-card">
                  <span className="font-mono text-[0.6875rem] text-accent-text">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mt-1.5 block text-sm font-medium text-foreground">{study.navLabel}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </PageHeader>

      {caseStudies.map((study, index) => (
        <CaseStudyArticle key={study.id} study={study} index={index} />
      ))}

      <section aria-labelledby="case-cta" className="reveal border-t border-border py-16 sm:py-20">
        <h2 id="case-cta" className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
          Working on a similar problem?
        </h2>
        <p className="mt-3 max-w-[56ch] text-lg leading-relaxed text-muted-foreground">
          I take on architecture reviews, advisory work and hands-on builds.
        </p>
        <div className="mt-8">
          <ButtonLink href="/contact">
            Get in touch
            <ArrowNudge />
          </ButtonLink>
        </div>
      </section>
    </div>
  )
}
