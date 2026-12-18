'use client'

import { memo, useSyncExternalStore } from 'react'
import { Moon, Sun } from 'lucide-react'

import { useTheme } from '@/components/theme/provider'
import { cn } from '@/lib/utils'

interface ThemeToggleProps {
  className?: string
  size?: 'sm' | 'md'
}

// True only after hydration. The server can't know the visitor's theme, so the pressed state is
// left out of the server markup and filled in on the client, avoiding a hydration mismatch.
const noSubscription = () => () => {}
const useHydrated = () =>
  useSyncExternalStore(
    noSubscription,
    () => true,
    () => false
  )

/** Toggle button for dark mode. Screen readers hear "Dark theme, pressed / not pressed". */
export const ThemeToggle = memo(function ThemeToggle({ className = '', size = 'md' }: ThemeToggleProps) {
  const { resolvedTheme, toggleTheme } = useTheme()
  const hydrated = useHydrated()
  const isDark = resolvedTheme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-slot="theme-toggle"
      data-state={hydrated ? (isDark ? 'on' : 'off') : undefined}
      aria-pressed={hydrated ? isDark : undefined}
      className={cn(
        'inline-flex items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground',
        size === 'sm' ? 'h-9 w-9' : 'h-10 w-10',
        className
      )}
      aria-label="Dark theme"
      title="Toggle dark theme"
    >
      {/* Both icons render; CSS picks one so server and client markup match. */}
      <Moon size={16} strokeWidth={1.75} aria-hidden="true" className="dark:hidden" />
      <Sun size={16} strokeWidth={1.75} aria-hidden="true" className="hidden dark:block" />
    </button>
  )
})
