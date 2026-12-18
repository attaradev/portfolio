import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

/** Small uppercase label above a heading. */
export function Eyebrow({ className, ...props }: ComponentProps<'p'>) {
  return <p data-slot="eyebrow" className={cn('eyebrow', className)} {...props} />
}

/** Mono chip for a technology or topic. */
export function Tag({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      data-slot="tag"
      className={cn(
        'inline-flex items-center rounded-xs border border-border px-1.5 py-0.5 font-mono text-[0.6875rem] leading-4 text-muted-foreground',
        className
      )}
      {...props}
    />
  )
}
