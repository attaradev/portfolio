import Link from 'next/link'
import type { ComponentProps } from 'react'
import { ArrowUpRight } from 'lucide-react'

import { cn } from '@/lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const buttonBase =
  'group/button inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color,scale] duration-150 ease-out-quart active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60'

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'h-10 px-4 bg-foreground text-background hover:bg-foreground/85',
  secondary: 'h-10 px-4 border border-border-strong text-foreground hover:border-foreground/50 hover:bg-muted/60',
  ghost: 'h-auto px-0 text-foreground hover:text-accent-text',
}

/** Button styling for any element: a variant, plus caller classes merged last. */
export function buttonClasses(variant: ButtonVariant = 'primary', className?: string) {
  return cn(buttonBase, buttonVariants[variant], className)
}

interface ButtonLinkProps extends Omit<ComponentProps<'a'>, 'href'> {
  href: string
  variant?: ButtonVariant
}

/** A link styled as a button: Next <Link> for internal routes, a new-tab <a> for external URLs. */
export function ButtonLink({ href, variant = 'primary', className, children, ...props }: ButtonLinkProps) {
  const shared = {
    'data-slot': 'button-link',
    'data-variant': variant,
    className: buttonClasses(variant, className),
    ...props,
  }
  if (/^(https?:|mailto:)/.test(href)) {
    const external = href.startsWith('http')
    return (
      <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...shared}>
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    )
  }
  return (
    <Link href={href} {...shared}>
      {children}
    </Link>
  )
}

/** Arrow that nudges on parent hover; pair with `group/button` or `group`. */
export function ArrowNudge({ className, ...props }: ComponentProps<typeof ArrowUpRight>) {
  return (
    <ArrowUpRight
      data-slot="arrow-nudge"
      size={16}
      aria-hidden="true"
      className={cn(
        'shrink-0 transition-transform duration-150 ease-out-quart group-hover:-translate-y-px group-hover:translate-x-px group-hover/button:-translate-y-px group-hover/button:translate-x-px',
        className
      )}
      {...props}
    />
  )
}
