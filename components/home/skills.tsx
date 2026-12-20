import { expertiseAreas, workingPrinciples } from '@/data/about'
import { Section } from '@/components/ui/layout'
import { Tag } from '@/components/ui/typography'

export function Expertise() {
  return (
    <Section id="expertise" index="02 — Focus" title="What I do">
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

export function Principles() {
  return (
    <Section id="principles" index="03 — Principles" title="How I work">
      <ol className="-mb-8 grid gap-x-12 sm:grid-cols-2">
        {workingPrinciples.map((principle, i) => (
          <li key={principle.title} className="group relative border-t border-border pt-6 pb-8">
            <span
              aria-hidden="true"
              className="absolute -top-px left-0 h-px w-10 bg-accent transition-[width] duration-300 ease-out group-hover:w-full motion-reduce:transition-none"
            />
            <span aria-hidden="true" className="font-mono text-sm text-accent-text">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-3 text-xl font-semibold tracking-[-0.015em] text-balance text-foreground">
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
