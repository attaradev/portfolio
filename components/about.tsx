import Image from 'next/image'

import {
  highlightStats,
  expertiseAreas,
  workingPrinciples,
  communityHighlights,
  certifications,
  credlyProfileUrl,
  earnedCertifications,
  aboutBio,
} from '@/data/about'
import type { Certification } from '@/types/content'
import { ArrowNudge } from '@/components/ui/button'
import { frame, PageHeader, Section } from '@/components/ui/layout'
import { RowList } from '@/components/ui/list'
import { Eyebrow, Tag } from '@/components/ui/typography'

function Story() {
  return (
    <section id="story" aria-label="Story" className="grid gap-10 pb-16 sm:pb-20 lg:grid-cols-[1fr_15rem] lg:gap-14">
      <div className="space-y-6">
        <p className="max-w-[60ch] text-xl leading-relaxed text-foreground text-pretty">{aboutBio.intro}</p>
        <p className="prose-body">{aboutBio.paragraph1}</p>
        <p className="prose-body">{aboutBio.paragraph2}</p>
        <p className="prose-body">
          {aboutBio.paragraph3} {aboutBio.blogLink.context}{' '}
          <a href={aboutBio.blogLink.url} target="_blank" rel="noopener noreferrer" className="link">
            {aboutBio.blogLink.text}
          </a>
          {aboutBio.blogLink.continuation}
        </p>
      </div>

      <aside className="order-first lg:order-0">
        <figure className="max-w-60">
          <div className="relative aspect-4/5 overflow-hidden rounded-lg border border-border bg-muted">
            <Image
              src="/profile.jpg"
              alt="Portrait of Mike Attara"
              fill
              sizes="15rem"
              className="object-cover"
              priority
            />
          </div>
        </figure>

        <dl className="mt-8 space-y-5 border-t border-border pt-6">
          {highlightStats.map((stat) => (
            <div key={stat.label}>
              <dt className="eyebrow">{stat.label}</dt>
              <dd className="mt-1.5">
                <span className="block font-medium text-foreground">{stat.value}</span>
                <span className="mt-1 block text-[0.8125rem] leading-relaxed text-muted-foreground">
                  {stat.description}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </aside>
    </section>
  )
}

function Principles() {
  return (
    <Section id="principles" index="01 — Principles" title="How I work">
      <RowList items={workingPrinciples} titleWidth="12rem" />
    </Section>
  )
}

function Expertise() {
  return (
    <Section id="expertise" index="02 — Expertise" title="Areas of expertise">
      <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
        {expertiseAreas.map((item) => {
          const Icon = item.icon
          return (
            <article key={item.title} className="flex flex-col bg-background p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Icon size={18} strokeWidth={1.75} className="text-accent-text" aria-hidden="true" />
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-foreground">{item.title}</h3>
              </div>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{item.description}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${item.title} topics`}>
                {item.topics.map((topic) => (
                  <li key={topic}>
                    <Tag>{topic}</Tag>
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

function Community() {
  return (
    <Section id="community" index="03 — Community" title="Community">
      <figure className="mb-10">
        <div className="relative aspect-3/2 overflow-hidden rounded-lg border border-border bg-muted">
          <Image
            src="/images/pycon.jpg"
            alt="Mike Attara working on a laptop at a PyCon Ghana workshop"
            fill
            sizes="(min-width: 1024px) 48rem, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-3 text-[0.8125rem] text-muted-foreground">
          At a PyCon Ghana workshop. Photo: PyCon Ghana.
        </figcaption>
      </figure>
      <RowList items={communityHighlights} />
    </Section>
  )
}

const issuedBy = (cert: Certification) => (cert.year ? `${cert.issuer} · ${cert.year}` : cert.issuer)

function CertificationName({ cert }: { cert: Certification }) {
  if (!cert.verifyUrl) return <span className="font-medium text-foreground">{cert.title}</span>
  return (
    <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="link font-medium">
      {cert.title}
      <span className="sr-only"> (verify credential, opens in a new tab)</span>
    </a>
  )
}

function EarnedGroup({ label, certs }: { label: string; certs: Certification[] }) {
  return (
    <div>
      <Eyebrow className="mb-3">{label}</Eyebrow>
      <ul className="border-t border-border">
        {certs.map((cert) => (
          <li
            key={cert.title}
            className="flex flex-col gap-1 border-b border-border py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
          >
            <CertificationName cert={cert} />
            <span className="text-sm text-muted-foreground sm:shrink-0 sm:text-right">{issuedBy(cert)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Certifications() {
  const inProgress = certifications.filter((c) => c.status === 'in-progress')

  return (
    <Section
      id="certifications"
      index="04 — Credentials"
      title="Learning and certifications"
      description="Always learning, mostly cloud, Kubernetes and security."
      aside={
        <a
          href={credlyProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          All badges on Credly
          <ArrowNudge />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      }
    >
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-10">
          <EarnedGroup label="Certifications" certs={earnedCertifications.filter((c) => c.kind === 'certification')} />
          <EarnedGroup
            label="Professional certificates"
            certs={earnedCertifications.filter((c) => c.kind === 'certificate')}
          />
        </div>
        <div>
          <Eyebrow className="mb-3">In progress</Eyebrow>
          <ul className="border-t border-border">
            {inProgress.map((cert) => (
              <li key={cert.title} className="border-b border-dashed border-border-strong py-3.5">
                <span className="block font-medium text-foreground">{cert.title}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

export default function About() {
  return (
    <div className={`${frame} page-enter pt-16 sm:pt-24`}>
      <PageHeader index="02" label="About" title="Teacher turned platform engineer." />
      <Story />
      <Principles />
      <Expertise />
      <Community />
      <Certifications />
    </div>
  )
}
