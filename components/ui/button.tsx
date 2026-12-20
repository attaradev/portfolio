import Link from 'next/link'
import type { ComponentProps } from 'react'
import { ArrowUpRight } from 'lucide-react'

import { cn } from '@/lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const buttonBase =
  'group/button inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color,scale] duration-150 ease-out-quart active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60'

// Filled buttons: 44px tall on touch screens (Apple HIG 44pt, WCAG 2.5.5), 40px from sm up where
// pointing is precise. From sm up a shared minimum width keeps rows even (on phones the ButtonGroup
// columns set the width); ghost buttons stay text-width.
const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'h-11 px-3 sm:h-10 sm:px-4 sm:min-w-44 bg-accent text-accent-foreground hover:bg-accent/88',
  secondary:
    'h-11 px-3 sm:h-10 sm:px-4 sm:min-w-44 border border-border-strong text-foreground hover:border-foreground/50 hover:bg-muted/60',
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

/**
 * A link styled as a button: Next <Link> for internal routes, a new-tab <a> for external URLs.
 * External links get the ↗ arrow automatically, so it always means "leaves the site".
 */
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
        {external && (
          <>
            <ArrowNudge />
            <span className="sr-only"> (opens in a new tab)</span>
          </>
        )}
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

/**
 * A row of buttons: primary first, then secondary. On phones (360px and up) it is two equal columns,
 * so a pair sits side by side; a lone button spans the full width; narrower screens stack them.
 * From sm up, buttons sit in a row at the shared minimum width.
 */
export function ButtonGroup({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="button-group"
      className={cn(
        'mt-8 grid gap-2 min-[22.5rem]:grid-cols-2 [&>:first-child:nth-last-child(odd)]:col-span-full sm:flex sm:flex-wrap sm:items-center sm:gap-3',
        className
      )}
      {...props}
    />
  )
}
