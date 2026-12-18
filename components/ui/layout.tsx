import type { ComponentProps, ReactNode } from 'react'

import { ButtonGroup } from '@/components/ui/button'
import { Eyebrow } from '@/components/ui/typography'
import { cn } from '@/lib/utils'

/** Horizontal page frame shared by every route. Left-aligned, editorial measure. */
export const frame = 'w-full max-w-5xl px-6 sm:px-10 lg:px-14 xl:px-20'

interface PageHeaderProps extends Omit<ComponentProps<'header'>, 'title'> {
  index: string
  label: string
  title: ReactNode
  lead?: ReactNode
  /** Buttons, laid out as a ButtonGroup. Other content goes in children. */
  actions?: ReactNode
}

/** Top-of-page header: mono index, title, lead paragraph, then optional actions and content. */
export function PageHeader({ index, label, title, lead, actions, children, className, ...props }: PageHeaderProps) {
  return (
    <header data-slot="page-header" className={cn('pb-12 sm:pb-16', className)} {...props}>
      <Eyebrow className="mb-6 flex items-center gap-3">
        <span className="text-accent-text">{index}</span>
        <span aria-hidden="true" className="h-px w-6 bg-border-strong" />
        <span>{label}</span>
      </Eyebrow>
      <h1 className="max-w-[22ch] text-title font-semibold tracking-tight text-balance text-foreground">{title}</h1>
      {lead && <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground text-pretty">{lead}</p>}
      {actions && <ButtonGroup data-slot="page-header-actions">{actions}</ButtonGroup>}
      {children && (
        <div data-slot="page-header-content" className="mt-8 flex flex-wrap items-center gap-3">
          {children}
        </div>
      )}
    </header>
  )
}

interface SectionProps extends Omit<ComponentProps<'section'>, 'title'> {
  index?: string
  title: ReactNode
  description?: ReactNode
  aside?: ReactNode
}

/** A titled content section introduced by a hairline rule; rises in on scroll. */
export function Section({ id, index, title, description, aside, children, className, ...props }: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined
  return (
    <section
      data-slot="section"
      id={id}
      aria-labelledby={headingId}
      className={cn('reveal border-t border-border pt-10 pb-16 sm:pb-20', className)}
      {...props}
    >
      <div data-slot="section-header" className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          {index && <Eyebrow className="mb-3 text-accent-text">{index}</Eyebrow>}
          <h2 id={headingId} className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-[1.75rem]">
            {title}
          </h2>
          {description && (
            <p className="mt-3 max-w-[60ch] leading-relaxed text-muted-foreground text-pretty">{description}</p>
          )}
        </div>
        {aside}
      </div>
      {children}
    </section>
  )
}
