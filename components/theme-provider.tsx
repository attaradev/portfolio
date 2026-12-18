'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { flushSync } from 'react-dom'

type Theme = 'light' | 'dark'
type ThemePreference = Theme | 'system'

interface ThemeContextValue {
  theme: ThemePreference
  resolvedTheme: Theme
  setTheme: (value: ThemePreference) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

// Keep in sync with the pre-paint script in app/layout.tsx.
const STORAGE_KEY = 'theme-preference'
const DARK_QUERY = '(prefers-color-scheme: dark)'

function getStoredPreference(): ThemePreference {
  if (typeof window === 'undefined') return 'system'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return stored === 'light' || stored === 'dark' ? stored : 'system'
}

function subscribeToSystemTheme(onChange: () => void) {
  const media = window.matchMedia(DARK_QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

const systemPrefersDark = () => window.matchMedia(DARK_QUERY).matches
const serverPrefersDark = () => false

/** Hold off CSS colour transitions for a couple of frames so every element switches together. */
function suspendTransitions(root: HTMLElement) {
  root.dataset.themeSwitching = ''
  requestAnimationFrame(() => requestAnimationFrame(() => delete root.dataset.themeSwitching))
}

/** Reflect the theme on <html> (class + data attribute) and persist explicit choices. */
function applyTheme(preference: ThemePreference, resolved: Theme) {
  const root = document.documentElement
  const isDark = root.classList.contains('dark')
  if (isDark !== (resolved === 'dark')) suspendTransitions(root)
  root.classList.toggle('dark', resolved === 'dark')
  if (preference === 'system') {
    if (resolved === 'dark') root.dataset.theme = 'dark'
    else delete root.dataset.theme
    window.localStorage.removeItem(STORAGE_KEY)
    return
  }
  root.dataset.theme = resolved
  window.localStorage.setItem(STORAGE_KEY, preference)
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemePreference>(getStoredPreference)
  const prefersDark = useSyncExternalStore(subscribeToSystemTheme, systemPrefersDark, serverPrefersDark)
  const resolvedTheme: Theme = theme === 'system' ? (prefersDark ? 'dark' : 'light') : theme

  useEffect(() => applyTheme(theme, resolvedTheme), [theme, resolvedTheme])

  // Crossfade the switch with a view transition where supported; otherwise switch instantly.
  const toggleTheme = useCallback(() => {
    const next: Theme = resolvedTheme === 'dark' ? 'light' : 'dark'
    const commit = () => {
      applyTheme(next, next)
      flushSync(() => setTheme(next))
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduceMotion) commit()
    else document.startViewTransition(commit)
  }, [resolvedTheme])

  const value = useMemo(() => ({ theme, resolvedTheme, setTheme, toggleTheme }), [theme, resolvedTheme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
