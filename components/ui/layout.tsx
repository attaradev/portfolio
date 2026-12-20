import type { ComponentProps, ReactNode } from 'react'

import { ButtonGroup } from '@/components/ui/button'
import { Eyebrow } from '@/components/ui/typography'
import { cn } from '@/lib/utils'

/** Horizontal page frame shared by every route: left-aligned beside the sidebar, centred in the
 * remaining space on very wide screens so the page doesn't hug the sidebar. Editorial measure. */
export const frame = 'w-full max-w-5xl px-6 sm:px-10 lg:px-14 xl:px-20 2xl:mx-auto 2xl:max-w-6xl'

interface PageHeaderProps extends Omit<ComponentProps<'header'>, 'title'> {
  label: string
  title: ReactNode
  lead?: ReactNode
  /** Buttons, laid out as a ButtonGroup. Other content goes in children. */
  actions?: ReactNode
}

/** Top-of-page header: label, title, lead paragraph, then optional actions and content. */
export function PageHeader({ label, title, lead, actions, children, className, ...props }: PageHeaderProps) {
  return (
    <header data-slot="page-header" className={cn('pb-12 sm:pb-16', className)} {...props}>
      <Eyebrow className="mb-6 flex items-center gap-3">
        <span aria-hidden="true" className="h-0.5 w-6 bg-accent" />
        <span>{label}</span>
      </Eyebrow>
      <h1 className="max-w-[22ch] text-title font-semibold tracking-tight text-balance text-foreground">{title}</h1>
      {lead && <p className="mt-6 max-w-[60ch] text-lg/relaxed text-pretty text-muted-foreground">{lead}</p>}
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
  title: ReactNode
  description?: ReactNode
  aside?: ReactNode
}

/** A titled content section introduced by a hairline rule that opens in the accent; rises in on scroll. */
export function Section({ id, title, description, aside, children, className, ...props }: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined
  return (
    <section
      data-slot="section"
      id={id}
      aria-labelledby={headingId}
      className={cn('relative reveal border-t border-border pt-10 pb-16 sm:pb-20', className)}
      {...props}
    >
      <span aria-hidden="true" className="absolute -top-px left-0 h-0.5 w-10 bg-accent" />
      <div data-slot="section-header" className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h2 id={headingId} className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-[1.75rem]">
            {title}
          </h2>
          {description && (
            <p className="mt-3 max-w-[60ch] leading-relaxed text-pretty text-muted-foreground">{description}</p>
          )}
        </div>
        {aside}
      </div>
      {children}
    </section>
  )
}
