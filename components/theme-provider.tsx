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

/** Reflect the theme on <html> (class + data attribute) and persist explicit choices. */
function applyTheme(preference: ThemePreference, resolved: Theme) {
  const root = document.documentElement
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

  const toggleTheme = useCallback(() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'), [resolvedTheme])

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
