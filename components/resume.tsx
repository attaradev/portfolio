'use client'

import dynamic from 'next/dynamic'
import type { ReactNode } from 'react'
import { Download } from 'lucide-react'

import {
  resumeIntro,
  resumeHeader,
  professionalSummary,
  coreCompetencies,
  resumeExperiences,
  openSource,
  technicalWriting,
  certifications,
  education,
  community,
} from '@/data/resume'
import { DashList, PageHeader, buttonClasses, frame } from '@/components/ui/primitives'

const ResumeDownloadButton = dynamic(() => import('@/components/resume-download-button'), {
  ssr: false,
  loading: () => (
    <span className={buttonClasses('primary', 'opacity-70')}>
      <Download size={16} aria-hidden="true" />
      Download PDF
    </span>
  ),
})

/** Résumé section: label in the left margin, content on the right. */
function ResumeSection({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-heading` : undefined}
      className="grid gap-x-10 gap-y-4 border-t border-border py-8 lg:grid-cols-[10rem_1fr] print:grid-cols-[8rem_1fr] print:gap-x-6 print:py-4"
    >
      <h2 id={id ? `${id}-heading` : undefined} className="eyebrow pt-1">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

export default function Resume() {
  const contacts = [
    { label: resumeHeader.contact.email, href: `mailto:${resumeHeader.contact.email}` },
    { label: resumeHeader.contact.website, href: `https://${resumeHeader.contact.website}` },
    { label: resumeHeader.contact.github, href: `https://${resumeHeader.contact.github}` },
    { label: resumeHeader.contact.linkedin, href: `https://${resumeHeader.contact.linkedin}` },
  ]

  return (
    <div className={`${frame} page-enter pt-16 sm:pt-24 print:max-w-none print:p-0`}>
      <div className="print:hidden">
        <PageHeader index="07" label="Resume" title="Resume" lead={resumeIntro.description}>
          {resumeIntro.downloads.map((download) => (
            <ResumeDownloadButton key={download.label} label={download.label} />
          ))}
        </PageHeader>
      </div>

      <div
        id="resume-content"
        className="mb-20 rounded-md border border-border bg-card/40 px-6 sm:px-10 print:m-0 print:rounded-none print:border-0 print:bg-transparent print:p-0"
      >
        {/* Document header */}
        <header className="flex flex-col gap-6 py-8 sm:py-10 lg:flex-row lg:items-end lg:justify-between print:flex-row print:items-end print:justify-between print:pt-0 print:pb-4">
          <div>
            <p className="text-3xl font-semibold tracking-tight text-foreground">{resumeHeader.name}</p>
            <p className="mt-1 text-lg text-accent-text">{resumeHeader.title}</p>
            <p className="mt-2 text-sm text-muted-foreground">{resumeHeader.location}</p>
          </div>
          <ul className="space-y-1 font-mono text-[0.8125rem] lg:text-right print:text-right">
            {contacts.map((c) => (
              <li key={c.href}>
                <a href={c.href} className="text-muted-foreground transition-colors hover:text-foreground">
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </header>

        <ResumeSection id="summary" title="Summary">
          <p className="prose-body text-foreground/85">{professionalSummary}</p>
        </ResumeSection>

        <ResumeSection id="competencies" title="Competencies">
          <dl className="space-y-3">
            {Object.entries(coreCompetencies).map(([category, skills]) => (
              <div key={category} className="grid gap-x-6 gap-y-0.5 sm:grid-cols-[12rem_1fr]">
                <dt className="text-sm font-medium text-foreground">{category}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{skills}</dd>
              </div>
            ))}
          </dl>
        </ResumeSection>

        <ResumeSection id="resume-experience" title="Experience">
          <ol className="space-y-8 print:space-y-4">
            {resumeExperiences.map((exp) => (
              <li key={`${exp.company}-${exp.period}`} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-semibold text-foreground">{exp.title}</h3>
                  <span className="font-mono text-[0.75rem] text-muted-foreground tabular">{exp.period}</span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {exp.company} · {exp.location}
                </p>
                <DashList items={exp.bullets} className="mt-3 text-[0.9375rem]" />
                {exp.technologies && (
                  <p className="mt-3 font-mono text-[0.75rem] leading-relaxed text-faint">{exp.technologies}</p>
                )}
              </li>
            ))}
          </ol>
        </ResumeSection>

        <ResumeSection id="resume-open-source" title="Open source">
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h3 className="font-semibold text-foreground">{openSource.title}</h3>
            <span className="text-sm text-muted-foreground">{openSource.role}</span>
          </div>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{openSource.description}</p>
          <DashList items={openSource.highlights} className="mt-3 text-[0.9375rem]" />
          <a
            href={`https://${openSource.url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link mt-3 inline-block font-mono text-[0.8125rem]"
          >
            {openSource.url}
          </a>
        </ResumeSection>

        <ResumeSection title="Writing">
          <p className="text-[0.9375rem] text-muted-foreground">{technicalWriting.description}</p>
          <DashList items={technicalWriting.topics} className="mt-3 text-[0.9375rem]" />
        </ResumeSection>

        <ResumeSection id="credentials" title="Certifications">
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 print:grid-cols-1 print:gap-y-1">
            {certifications.map((cert) => (
              <li key={cert.name} className="text-[0.9375rem] text-foreground">
                {cert.name}
                <span className="text-muted-foreground"> · {cert.detail}</span>
              </li>
            ))}
          </ul>
        </ResumeSection>

        <ResumeSection title="Education">
          <p className="font-medium text-foreground">{education.degree}</p>
          <p className="text-sm text-muted-foreground">
            {education.institution} · {education.location}
          </p>
        </ResumeSection>

        <ResumeSection title="Community">
          <DashList items={community} className="text-[0.9375rem]" />
        </ResumeSection>
      </div>
    </div>
  )
}
