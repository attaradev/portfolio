import Link from 'next/link'

import { caseStudiesIntro, caseStudies } from '@/data/case-studies'
import type { CaseStudy } from '@/types/content'
import { ArrowNudge, ButtonGroup, ButtonLink } from '@/components/ui/button'
import { frame, PageHeader } from '@/components/ui/layout'

/** Numbered list of case studies, each linking to its own page. Shared with the home page. */
export function CaseList({ studies = caseStudies }: { studies?: CaseStudy[] }) {
  return (
    <ol className="border-t border-border">
      {studies.map((study, i) => (
        <li key={study.id} id={study.id} className="border-b border-border">
          <Link
            href={`/case-studies/${study.id}`}
            className="group grid gap-x-8 gap-y-2 py-6 transition-colors duration-150 sm:grid-cols-[3rem_1fr_auto] sm:py-7"
          >
            <span className="font-mono text-[0.6875rem] text-faint tabular sm:pt-1.5">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>
              <span className="eyebrow mb-1.5 block">{study.navLabel}</span>
              <span className="block text-lg font-medium tracking-[-0.01em] text-foreground transition-colors group-hover:text-accent-text">
                {study.title}
              </span>
              <span className="mt-1.5 block leading-relaxed text-muted-foreground">{study.outcome}</span>
            </span>
            <ArrowNudge className="hidden text-faint group-hover:text-foreground sm:mt-1.5 sm:block" />
          </Link>
        </li>
      ))}
    </ol>
  )
}

/** Closing call to action on the case study pages. */
export function CaseCta() {
  return (
    <section aria-labelledby="case-cta" className="py-16 sm:py-20">
      <h2 id="case-cta" className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
        Working on a similar problem?
      </h2>
      <p className="mt-3 max-w-[56ch] text-lg leading-relaxed text-muted-foreground">
        I take on architecture reviews, advisory work and hands-on builds.
      </p>
      <ButtonGroup>
        <ButtonLink href="/contact">Get in touch</ButtonLink>
      </ButtonGroup>
    </section>
  )
}

export default function CaseStudies() {
  return (
    <div className={`${frame} pt-10`}>
      <PageHeader
        index="04"
        label="Case studies"
        title="Some problems solved in depth."
        lead={caseStudiesIntro.description}
      />
      <CaseList />
      <CaseCta />
    </div>
  )
}
