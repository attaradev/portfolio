import type { ComponentProps, ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface DashListProps extends Omit<ComponentProps<'ul'>, 'children'> {
  items: ReactNode[]
}

/** Bulleted list with short accent dashes instead of dots. */
export function DashList({ items, className, ...props }: DashListProps) {
  return (
    <ul data-slot="dash-list" className={cn('space-y-2.5', className)} {...props}>
      {items.map((item, i) => (
        <li key={i} className="relative pl-5 leading-relaxed text-muted-foreground">
          <span aria-hidden="true" className="absolute top-[0.8em] left-0 h-px w-2.5 bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  )
}
