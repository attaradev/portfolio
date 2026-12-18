'use client'

import { memo } from 'react'
import { Moon, Sun } from 'lucide-react'

import { useTheme } from '@/components/theme-provider'
import { cn } from '@/lib/utils'

interface ThemeToggleProps {
  className?: string
  size?: 'sm' | 'md'
}

export const ThemeToggle = memo(function ThemeToggle({ className = '', size = 'md' }: ThemeToggleProps) {
  const { toggleTheme } = useTheme()
  // Static label so server and client markup match regardless of the stored theme.
  const label = 'Toggle light and dark theme'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        'inline-flex items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground',
        size === 'sm' ? 'h-9 w-9' : 'h-10 w-10',
        className
      )}
      aria-label={label}
      title={label}
    >
      {/* Both icons render; CSS picks one so server and client markup match. */}
      <Moon size={16} strokeWidth={1.75} aria-hidden="true" className="dark:hidden" />
      <Sun size={16} strokeWidth={1.75} aria-hidden="true" className="hidden dark:block" />
    </button>
  )
})
