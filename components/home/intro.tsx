import Image from 'next/image'

import { heroContent, heroCtas, proofStats } from '@/data/hero'
import { quickFacts } from '@/data/navigation'
import { profile } from '@/data/profile'
import ResumeDownloadButton from '@/components/resume/download'
import { ButtonGroup, ButtonLink } from '@/components/ui/button'
import { Eyebrow } from '@/components/ui/typography'

export function Intro() {
  return (
    <header className="glow grid gap-10 pt-10 pb-8 sm:pb-10 lg:grid-cols-[1fr_13rem] lg:gap-14">
      <div>
        <Eyebrow className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-foreground">{profile.name}</span>
          <span aria-hidden="true" className="h-px w-6 bg-border-strong" />
          <span>{profile.role}</span>
        </Eyebrow>

        <h1 className="max-w-[18ch] text-display font-semibold tracking-[-0.035em] text-balance text-foreground">
          {heroContent.headline}
        </h1>

        <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-muted-foreground text-pretty sm:text-xl sm:leading-relaxed">
          {heroContent.subheadline}
        </p>

        <ButtonGroup>
          <ButtonLink href={heroCtas.primary.href}>{heroCtas.primary.label}</ButtonLink>
          <ResumeDownloadButton variant="secondary" />
          <ButtonLink href={heroCtas.secondary.href} variant="secondary">
            {heroCtas.secondary.label}
          </ButtonLink>
        </ButtonGroup>
      </div>

      <figure className="order-first max-w-52 lg:order-0 lg:max-w-none">
        <div className="relative aspect-4/5 overflow-hidden rounded-lg border border-border bg-muted">
          <Image
            src="/profile.jpg"
            alt={`Portrait of ${profile.name}`}
            fill
            sizes="13rem"
            className="object-cover"
            priority
          />
        </div>
      </figure>

      <dl className="grid gap-x-10 gap-y-4 border-t border-border pt-6 sm:grid-cols-3 lg:col-span-2">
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
