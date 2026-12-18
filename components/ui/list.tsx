import type { ComponentProps, CSSProperties, ReactNode } from 'react'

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

interface RowListItem {
  title: ReactNode
  description: ReactNode
}

interface RowListProps extends Omit<ComponentProps<'ul'>, 'children'> {
  items: RowListItem[]
  titleWidth?: string
}

/** Hairline-separated rows: a short title beside its description. */
export function RowList({ items, titleWidth = '16rem', className, style, ...props }: RowListProps) {
  return (
    <ul
      data-slot="row-list"
      style={{ '--row-title': titleWidth, ...style } as CSSProperties}
      className={cn('border-t border-border', className)}
      {...props}
    >
      {items.map((item, i) => (
        <li
          key={i}
          className="grid gap-x-8 gap-y-1.5 border-b border-border py-6 sm:grid-cols-[minmax(0,var(--row-title))_1fr]"
        >
          <h3 className="font-medium text-foreground">{item.title}</h3>
          <p className="leading-relaxed text-muted-foreground">{item.description}</p>
        </li>
      ))}
    </ul>
  )
}
