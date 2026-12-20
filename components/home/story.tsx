import { aboutBio } from '@/data/about'
import { Section } from '@/components/ui/layout'

export function Story() {
  return (
    <Section id="story" index="01 — Story" title="Teacher turned software engineer">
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
    </Section>
  )
}
