import Image from 'next/image'

import { communityHighlights, certifications, credlyProfileUrl, earnedCertifications } from '@/data/about'
import type { Certification } from '@/types/content'
import { ArrowNudge } from '@/components/ui/button'
import { Section } from '@/components/ui/layout'
import { Eyebrow } from '@/components/ui/typography'

export function Community() {
  return (
    <Section id="community" index="06 — Community" title="Community">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
        <figure>
          <div className="relative aspect-3/2 overflow-hidden rounded-lg border border-border bg-muted lg:aspect-4/5">
            <Image
              src="/images/pycon.jpg"
              alt="Mike Attara working on a laptop at a PyCon Ghana workshop"
              fill
              sizes="(min-width: 1024px) 24rem, 100vw"
              className="object-cover object-[65%_center]"
            />
          </div>
          <figcaption className="mt-3 text-[0.8125rem] text-muted-foreground">
            At a PyCon Ghana workshop. Photo: PyCon Ghana.
          </figcaption>
        </figure>
        <ul className="self-start border-t border-border">
          {communityHighlights.map((item) => (
            <li key={item.title} className="border-b border-border py-5">
              <h3 className="font-semibold tracking-[-0.01em] text-foreground">{item.title}</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-pretty text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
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

export function Certifications() {
  const inProgress = certifications.filter((c) => c.status === 'in-progress')

  return (
    <Section
      id="certifications"
      index="07 — Credentials"
      title="Learning and certifications"
      description="Always learning: cloud and Kubernetes, and right now cybersecurity."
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
