import Link from 'next/link'

import { featuredProject } from '@/data/hero'
import { caseStudies, caseStudiesIntro } from '@/data/case-studies'
import { CaseList } from '@/components/case-studies'
import { ArrowNudge, ButtonGroup, ButtonLink } from '@/components/ui/button'
import { Section } from '@/components/ui/layout'
import { DashList } from '@/components/ui/list'
import { Eyebrow } from '@/components/ui/typography'

export function SelectedWork() {
  return (
    <Section
      id="selected-work"
      index="04 — Case studies"
      title="Some problems solved in depth"
      description={caseStudiesIntro.description}
      aside={
        <Link
          href="/case-studies"
          className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          All case studies
          <ArrowNudge />
        </Link>
      }
    >
      <CaseList studies={caseStudies.slice(0, 4)} />
    </Section>
  )
}

export function OpenSource() {
  return (
    <Section
      id="open-source"
      index="05 — Open source"
      title={featuredProject.title}
      description={featuredProject.tagline}
    >
      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div className="space-y-5">
          <p className="prose-body">{featuredProject.description}</p>
          <p className="prose-body">
            <strong>Why it matters.</strong> {featuredProject.whyItMatters}
          </p>
          <ButtonGroup>
            {featuredProject.links.map((link) => (
              <ButtonLink key={link.label} href={link.href} variant="secondary">
                {link.label}
              </ButtonLink>
            ))}
          </ButtonGroup>
        </div>
        <div className="rounded-md border border-border bg-card p-6">
          <Eyebrow className="mb-4">What it solves</Eyebrow>
          <DashList items={featuredProject.features} className="text-[0.9375rem]" />
        </div>
      </div>
    </Section>
  )
}
