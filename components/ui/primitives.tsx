import Link from 'next/link'
import type { ComponentProps, CSSProperties, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

import { cn } from '@/lib/utils'

/** Horizontal page frame shared by every route. Left-aligned, editorial measure. */
export const frame = 'w-full max-w-[64rem] px-6 sm:px-10 lg:px-14 xl:px-20'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const buttonBase =
  'group/button inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color] duration-150 ease-[var(--ease-out-quart)] disabled:pointer-events-none disabled:opacity-60'

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'h-10 px-4 bg-foreground text-background hover:bg-foreground/85',
  secondary: 'h-10 px-4 border border-border-strong text-foreground hover:border-foreground/50 hover:bg-muted/60',
  ghost: 'h-auto px-0 text-foreground hover:text-accent-text',
}

export function buttonClasses(variant: ButtonVariant = 'primary', className?: string) {
  return cn(buttonBase, buttonVariants[variant], className)
}

interface ButtonLinkProps extends Omit<ComponentProps<'a'>, 'href'> {
  href: string
  variant?: ButtonVariant
  children: ReactNode
}

/** Renders a Next <Link> for internal routes and a new-tab <a> for external URLs. */
export function ButtonLink({ href, variant = 'primary', className, children, ...rest }: ButtonLinkProps) {
  const classes = buttonClasses(variant, className)
  if (/^(https?:|mailto:)/.test(href)) {
    const external = href.startsWith('http')
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    )
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  )
}

/** Arrow that nudges on parent hover; pair with `group/button` or `group`. */
export function ArrowNudge({ className }: { className?: string }) {
  return (
    <ArrowUpRight
      size={16}
      aria-hidden="true"
      className={cn(
        'shrink-0 transition-transform duration-150 ease-[var(--ease-out-quart)] group-hover:-translate-y-px group-hover:translate-x-px group-hover/button:-translate-y-px group-hover/button:translate-x-px',
        className
      )}
    />
  )
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-xs border border-border px-1.5 py-0.5 font-mono text-[0.6875rem] leading-4 text-muted-foreground',
        className
      )}
    >
      {children}
    </span>
  )
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('eyebrow', className)}>{children}</p>
}

interface PageHeaderProps {
  index: string
  label: string
  title: ReactNode
  lead?: ReactNode
  children?: ReactNode
}

/** Top-of-page header: mono index, confident title, lead paragraph, optional actions. */
export function PageHeader({ index, label, title, lead, children }: PageHeaderProps) {
  return (
    <header className="pb-12 sm:pb-16">
      <Eyebrow className="mb-6 flex items-center gap-3">
        <span className="text-accent-text">{index}</span>
        <span aria-hidden="true" className="h-px w-6 bg-border-strong" />
        <span>{label}</span>
      </Eyebrow>
      <h1 className="max-w-[22ch] text-title font-semibold tracking-[-0.025em] text-balance text-foreground">
        {title}
      </h1>
      {lead && <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground text-pretty">{lead}</p>}
      {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
    </header>
  )
}

interface SectionProps {
  id?: string
  index?: string
  title: ReactNode
  description?: ReactNode
  aside?: ReactNode
  children: ReactNode
  className?: string
}

/** A titled content section introduced by a hairline rule. */
export function Section({ id, index, title, description, aside, children, className }: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn('border-t border-border pt-10 pb-16 sm:pb-20', className)}
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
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

/** Bulleted list with short accent dashes instead of dots. */
export function DashList({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={cn('space-y-2.5', className)}>
      {items.map((item, i) => (
        <li key={i} className="relative pl-5 leading-relaxed text-muted-foreground">
          <span aria-hidden="true" className="absolute top-[0.8em] left-0 h-px w-2.5 bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  )
}

interface RowListItem {
  title: ReactNode
  description: ReactNode
}

/** Hairline-separated rows: a short title beside its description. */
export function RowList({ items, titleWidth = '16rem' }: { items: RowListItem[]; titleWidth?: string }) {
  return (
    <ul className="border-t border-border">
      {items.map((item, i) => (
        <li
          key={i}
          style={{ '--row-title': titleWidth } as CSSProperties}
          className="grid gap-x-8 gap-y-1.5 border-b border-border py-6 sm:grid-cols-[minmax(0,var(--row-title))_1fr]"
        >
          <h3 className="font-medium text-foreground">{item.title}</h3>
          <p className="leading-relaxed text-muted-foreground">{item.description}</p>
        </li>
      ))}
    </ul>
  )
}
