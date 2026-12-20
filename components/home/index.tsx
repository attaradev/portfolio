import { closingCta } from '@/data/hero'
import { Certifications, Community } from '@/components/home/credentials'
import { Intro, ProofStats } from '@/components/home/intro'
import { Expertise, Principles } from '@/components/home/skills'
import { Story } from '@/components/home/story'
import { OpenSource, SelectedWork } from '@/components/home/work'
import { ButtonGroup, ButtonLink } from '@/components/ui/button'
import { frame } from '@/components/ui/layout'

function Closing() {
  return (
    <section aria-labelledby="closing-heading" className="reveal border-t border-border py-16 sm:py-24">
      <h2 id="closing-heading" className="max-w-[20ch] text-title font-semibold tracking-tight text-balance">
        {closingCta.heading}
      </h2>
      <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted-foreground">{closingCta.description}</p>
      <ButtonGroup>
        <ButtonLink href={closingCta.primaryCta.href}>{closingCta.primaryCta.label}</ButtonLink>
        <ButtonLink href={closingCta.secondaryCta.href} variant="secondary">
          {closingCta.secondaryCta.label}
        </ButtonLink>
      </ButtonGroup>
    </section>
  )
}

/** The one landing page: who I am, what I do and how, the work, then credentials. */
export default function Home() {
  return (
    <div className={frame}>
      <Intro />
      <ProofStats />
      <Story />
      <Expertise />
      <Principles />
      <SelectedWork />
      <OpenSource />
      <Community />
      <Certifications />
      <Closing />
    </div>
  )
}
