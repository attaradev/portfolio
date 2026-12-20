import { expertiseAreas, workingPrinciples } from '@/data/about'
import { Section } from '@/components/ui/layout'
import { Tag } from '@/components/ui/typography'

export function Expertise() {
  return (
    <Section id="expertise" title="What I do">
      <div className="border-b border-border">
        {expertiseAreas.map((item) => {
          const Icon = item.icon
          return (
            <article
              key={item.title}
              className="grid gap-x-10 gap-y-3 border-t border-border py-7 sm:grid-cols-[14rem_1fr] sm:py-8"
            >
              <div className="flex items-start gap-3">
                <Icon size={18} strokeWidth={1.75} className="mt-1 shrink-0 text-accent-text" aria-hidden="true" />
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-balance text-foreground">{item.title}</h3>
              </div>
              <div>
                <p className="max-w-[60ch] text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${item.title} topics`}>
                  {item.topics.map((topic) => (
                    <li key={topic}>
                      <Tag>{topic}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

export function Principles() {
  return (
    <Section id="principles" title="How I work">
      <ol className="grid gap-x-14 gap-y-10 sm:grid-cols-2">
        {workingPrinciples.map((principle) => (
          <li key={principle.title}>
            <h3 className="text-xl font-semibold tracking-[-0.015em] text-balance text-foreground">
              {principle.title}
            </h3>
            <p className="mt-2.5 max-w-[42ch] leading-relaxed text-pretty text-muted-foreground">
              {principle.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
