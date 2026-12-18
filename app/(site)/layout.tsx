'use client'

import type { ReactNode } from 'react'
import { useEffect, useState, ViewTransition } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

import Navigation from '@/components/navigation'
import SiteFooter from '@/components/footer'
import { ThemeToggle } from '@/components/theme/toggle'

export default function SiteLayout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const [lastPathname, setLastPathname] = useState(pathname)

  // Close the mobile menu when the route changes (including back/forward navigation).
  if (pathname !== lastPathname) {
    setLastPathname(pathname)
    setMobileMenuOpen(false)
  }

  // Escape closes the menu (returning focus to the toggle); lock background scroll while open.
  useEffect(() => {
    if (!mobileMenuOpen) return

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false)
        document.getElementById('mobile-menu-toggle')?.focus()
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  return (
    <div className="min-h-screen bg-background text-foreground print:min-h-0 print:bg-white">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-border bg-background/90 px-6 backdrop-blur-md md:hidden print:hidden">
        <Link href="/" className="font-semibold tracking-[-0.015em] text-foreground">
          Mike Attara
        </Link>
        <div className="flex items-center gap-1">
          <ThemeToggle size="sm" />
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted"
            aria-expanded={mobileMenuOpen}
            data-state={mobileMenuOpen ? 'open' : 'closed'}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <div className="print:hidden">
        <Navigation mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      </div>

      <div className="flex min-h-screen flex-col md:ml-64 lg:ml-72 print:ml-0 print:min-h-0">
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {/* The wrapper persists across routes, so page-enter plays on the first load only;
              client navigations animate through the view transition instead (globals.css). */}
          <ViewTransition default="none" update="page">
            <div className="page-enter">{children}</div>
          </ViewTransition>
        </main>
        <div className="print:hidden">
          <SiteFooter />
        </div>
      </div>
    </div>
  )
}
