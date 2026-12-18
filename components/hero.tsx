import Link from 'next/link'

import {
  heroContent,
  heroCtas,
  proofStats,
  whatIDo,
  featuredProject,
  writingHighlights,
  writingProfileUrl,
  closingCta,
} from '@/data/hero'
import { caseStudies } from '@/data/case-studies'
import { quickFacts } from '@/data/navigation'
import { ArrowNudge, ButtonLink, DashList, Eyebrow, Section, frame } from '@/components/ui/primitives'

function Intro() {
  return (
    <header className="pt-16 pb-16 sm:pt-24 sm:pb-20 lg:pt-28">
      <Eyebrow className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-foreground">Mike Attara</span>
        <span aria-hidden="true" className="h-px w-6 bg-border-strong" />
        <span>Cloud &amp; Platform Engineer</span>
      </Eyebrow>

      <h1 className="max-w-[18ch] text-display font-semibold tracking-[-0.035em] text-balance text-foreground">
        {heroContent.headline}
      </h1>

      <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-muted-foreground text-pretty sm:text-xl sm:leading-relaxed">
        {heroContent.subheadline}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <ButtonLink href={heroCtas.primary.href}>
          {heroCtas.primary.label}
          <ArrowNudge />
        </ButtonLink>
        <ButtonLink href={heroCtas.secondary.href} variant="secondary">
          {heroCtas.secondary.label}
        </ButtonLink>
        <ButtonLink href="/resume" variant="ghost" className="ml-2 text-muted-foreground">
          Resume
          <span className="font-mono text-[0.6875rem] text-faint">PDF</span>
        </ButtonLink>
      </div>

      <dl className="mt-14 grid gap-x-10 gap-y-4 border-t border-border pt-6 sm:grid-cols-3">
        {quickFacts.map((fact) => (
          <div key={fact.label}>
            <dt className="eyebrow mb-1.5">{fact.label}</dt>
            <dd className="text-sm leading-relaxed text-foreground">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  )
}

function ProofStats() {
  return (
    <section aria-label="Track record" className="mb-20 sm:mb-24">
      <dl className="grid grid-cols-2 border-y border-border lg:grid-cols-4">
        {proofStats.map((stat, i) => (
          <div
            key={stat.label}
            className={[
              'py-6 pr-4 sm:py-8',
              i % 2 === 1 ? 'border-l border-border pl-5 sm:pl-6' : '',
              i >= 2 ? 'border-t border-border lg:border-t-0' : '',
              i === 2 ? 'lg:border-l lg:pl-6' : '',
            ].join(' ')}
          >
            <dt className="sr-only">{stat.label}</dt>
            <dd>
              <span className="block text-3xl font-semibold tracking-[-0.03em] text-foreground tabular sm:text-4xl">
                {stat.value}
              </span>
              <span className="mt-3 block text-sm font-medium text-foreground">{stat.label}</span>
              <span className="mt-1 block text-[0.8125rem] leading-snug text-muted-foreground">{stat.context}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Focus() {
  return (
    <Section id="focus" index="01 — Focus" title="What I do">
      <ol className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
        {whatIDo.map((item, i) => (
          <li key={item.title} className="bg-background p-6 sm:p-8">
            <span className="font-mono text-[0.6875rem] text-accent-text tabular">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-4 text-lg font-semibold tracking-[-0.01em] text-foreground">{item.title}</h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">{item.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function SelectedWork() {
  return (
    <Section
      id="selected-work"
      index="02 — Case studies"
      title="Selected work"
      description="Production problems, the constraints around them, and what changed after. Anonymized, with real numbers."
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
      <ol className="border-t border-border">
        {caseStudies.map((study, i) => (
          <li key={study.id} className="border-b border-border">
            <Link
              href={`/case-studies#${study.id}`}
              className="group grid gap-x-8 gap-y-2 py-6 transition-colors duration-150 sm:grid-cols-[3rem_1fr_auto] sm:py-7"
            >
              <span className="font-mono text-[0.6875rem] text-faint tabular sm:pt-1.5">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>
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
    </Section>
  )
}

function OpenSource() {
  return (
    <Section
      id="open-source"
      index="03 — Open source"
      title={featuredProject.title}
      description={featuredProject.tagline}
    >
      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div className="space-y-5">
          <p className="prose-body">{featuredProject.description}</p>
          <p className="prose-body">
            <strong>Why it matters.</strong> {featuredProject.whyItMatters}
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            {featuredProject.links.map((link, i) => (
              <ButtonLink
                key={link.label}
                href={link.href}
                variant={i === 0 ? 'secondary' : 'ghost'}
                className={i > 0 ? 'ml-2' : ''}
              >
                {link.label}
                <ArrowNudge />
              </ButtonLink>
            ))}
          </div>
        </div>
        <div className="rounded-md border border-border bg-card p-6">
          <Eyebrow className="mb-4">What it solves</Eyebrow>
          <DashList items={featuredProject.features} className="text-[0.9375rem]" />
        </div>
      </div>
    </Section>
  )
}

const postDate = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })

function Writing() {
  return (
    <Section
      id="writing"
      index="04 — Writing"
      title="Recent writing"
      description="Field notes on cloud security, delivery pipelines, and architecture."
      aside={
        <a
          href={writingProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          All posts on Medium
          <ArrowNudge />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      }
    >
      <ol className="border-t border-border">
        {[...writingHighlights]
          .sort((a, b) => b.date.localeCompare(a.date))
          .map((post) => (
            <li key={post.url} className="border-b border-border">
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-x-8 gap-y-1.5 py-6 sm:grid-cols-[6rem_1fr_auto]"
              >
                <time dateTime={post.date} className="font-mono text-[0.75rem] text-faint tabular sm:pt-1">
                  {postDate.format(new Date(post.date))}
                </time>
                <span>
                  <span className="block font-medium text-foreground transition-colors group-hover:text-accent-text">
                    {post.title}
                  </span>
                  <span className="mt-1.5 block leading-relaxed text-muted-foreground">{post.description}</span>
                </span>
                <ArrowNudge className="hidden text-faint group-hover:text-foreground sm:mt-1 sm:block" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
      </ol>
    </Section>
  )
}

function Closing() {
  return (
    <section aria-labelledby="closing-heading" className="border-t border-border py-16 sm:py-24">
      <h2 id="closing-heading" className="max-w-[20ch] text-title font-semibold tracking-[-0.025em] text-balance">
        {closingCta.heading}
      </h2>
      <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted-foreground">{closingCta.description}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href={closingCta.primaryCta.href}>
          {closingCta.primaryCta.label}
          <ArrowNudge />
        </ButtonLink>
        <ButtonLink href={closingCta.secondaryCta.href} variant="secondary">
          {closingCta.secondaryCta.label}
        </ButtonLink>
      </div>
    </section>
  )
}

export default function Hero() {
  return (
    <div className={`${frame} page-enter`}>
      <Intro />
      <ProofStats />
      <Focus />
      <SelectedWork />
      <OpenSource />
      <Writing />
      <Closing />
    </div>
  )
}
