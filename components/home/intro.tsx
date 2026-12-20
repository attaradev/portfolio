import Image from 'next/image'

import { heroContent, heroCtas, proofStats } from '@/data/hero'
import { quickFacts } from '@/data/navigation'
import { profile } from '@/data/profile'
import ResumeDownloadButton from '@/components/resume/download'
import { ButtonGroup, ButtonLink } from '@/components/ui/button'
import { Eyebrow } from '@/components/ui/typography'

export function Intro() {
  return (
    <header className="glow grid gap-10 pt-10 pb-8 sm:pb-10 xl:grid-cols-[1fr_13rem] xl:gap-14">
      <div>
        <div className="mb-8 flex items-center gap-4">
          {/* Below xl: a small portrait beside the name, so the headline stays on the first screen. */}
          <div className="relative size-16 shrink-0 overflow-hidden rounded-full bg-muted ring-2 ring-accent/30 ring-offset-2 ring-offset-background xl:hidden">
            <Image
              src="/profile.jpg"
              alt={`Portrait of ${profile.name}`}
              fill
              sizes="4rem"
              className="origin-[21%_37%] scale-155 object-cover object-top"
              loading="eager"
            />
          </div>
          <Eyebrow className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
            <span className="text-foreground">{profile.name}</span>
            <span aria-hidden="true" className="hidden h-px w-6 bg-border-strong sm:block" />
            <span>{profile.role}</span>
          </Eyebrow>
        </div>

        <h1 className="max-w-[18ch] text-display font-semibold tracking-[-0.035em] text-balance text-foreground">
          {heroContent.headline}
        </h1>

        <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-muted-foreground text-pretty sm:text-xl sm:leading-relaxed">
          {heroContent.subheadline}
        </p>

        {/* Three buttons: stay a grid through tablet widths so none is left alone on a row. */}
        <ButtonGroup className="sm:grid lg:flex">
          <ButtonLink href={heroCtas.primary.href}>{heroCtas.primary.label}</ButtonLink>
          <ResumeDownloadButton variant="secondary" aria-label="Download resume">
            <span className="sm:hidden">Resume</span>
            <span className="hidden sm:inline">Download resume</span>
          </ResumeDownloadButton>
          <ButtonLink href={heroCtas.secondary.href} variant="secondary">
            {heroCtas.secondary.label}
          </ButtonLink>
        </ButtonGroup>
      </div>

      <figure className="hidden xl:block">
        <div className="relative aspect-4/5 overflow-hidden rounded-lg border border-border bg-muted">
          <Image
            src="/profile.jpg"
            alt={`Portrait of ${profile.name}`}
            fill
            sizes="13rem"
            className="object-cover"
            loading="eager"
          />
        </div>
      </figure>

      <dl className="grid gap-x-10 gap-y-4 border-t border-border pt-6 sm:grid-cols-3 xl:col-span-2">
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

export function ProofStats() {
  return (
    <section aria-label="Track record" className="mb-12 sm:mb-16">
      <dl className="grid divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {proofStats.map((stat) => (
          <div key={stat.label} className="py-6 sm:px-6 sm:py-8 sm:first:pl-0">
            <dt className="sr-only">{stat.label}</dt>
            <dd>
              <span className="block text-3xl font-semibold tracking-[-0.03em] text-accent-text tabular sm:text-4xl">
                {stat.value}
              </span>
              <span aria-hidden="true" className="mt-3 block text-sm font-medium text-foreground">
                {stat.label}
              </span>
              <span className="mt-1 block text-[0.8125rem] leading-snug text-muted-foreground">{stat.context}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
