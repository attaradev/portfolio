'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef } from 'react'
import { FileText, Loader2 } from 'lucide-react'

import ResumeDownloadButton from '@/components/resume/download'
import { ThemeToggle } from '@/components/theme/toggle'
import { NAV_ITEMS, socialLinks, focusAreas } from '@/data/navigation'
import { profile } from '@/data/profile'
import { useFocusTrap } from '@/lib/focus'
import { useScrollSpy } from '@/lib/scroll'
import { cn } from '@/lib/utils'
import type { NavItem } from '@/types/content'

interface NavigationProps {
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
}

/** usePathname may or may not carry the trailing slash (trailingSlash: true); compare normalised paths. */
function normalise(path: string | null) {
  if (!path) return '/'
  return path.length > 1 ? path.replace(/\/+$/, '') : path
}

type NavVariant = 'sidebar' | 'mobile'

interface NavRowProps {
  item: NavItem
  index: number
  isActive: boolean
  variant: NavVariant
  onNavigate: () => void
}

function NavRow({ item, index, isActive, variant, onNavigate }: NavRowProps) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? 'page' : undefined}
      data-slot="nav-link"
      data-state={isActive ? 'active' : 'inactive'}
      className={cn(
        'group relative flex items-baseline gap-3 rounded-sm py-1.5 pr-2 pl-3 transition-colors duration-150',
        variant === 'mobile' ? 'py-3 text-lg' : 'text-[0.9375rem]',
        isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-1/2 left-0 h-4 w-0.5 -translate-y-1/2 rounded-full transition-colors duration-150',
          isActive ? 'bg-accent' : 'bg-transparent group-hover:bg-border-strong'
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          'font-mono text-[0.6875rem] tabular transition-colors',
          isActive ? 'text-accent-text' : 'text-faint'
        )}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className={cn(isActive && 'font-medium')}>{item.label}</span>
    </Link>
  )
}

/** In-page sections of the current route, highlighting the one being read. */
function SectionList({ item, activeSection }: { item: NavItem; activeSection: string | null }) {
  const pathname = normalise(usePathname())
  return (
    <ul
      className="mt-1 mb-3 ml-[2.4rem] space-y-0.5 border-l border-sidebar-border"
      aria-label={`${item.label} sections`}
    >
      {item.sections?.map((section) => {
        const current = section.href ? pathname === section.href : activeSection === section.id
        const Anchor = section.href ? Link : 'a'
        return (
          <li key={section.id}>
            <Anchor
              href={section.href ?? `#${section.id}`}
              aria-current={current ? (section.href ? 'page' : 'location') : undefined}
              data-state={current ? 'active' : 'inactive'}
              className={cn(
                '-ml-px block border-l py-1 pl-3 text-[0.8125rem] leading-snug transition-colors duration-150',
                current
                  ? 'border-accent text-foreground'
                  : 'border-transparent text-muted-foreground hover:border-border-strong hover:text-foreground'
              )}
            >
              {section.label}
            </Anchor>
          </li>
        )
      })}
    </ul>
  )
}

/** The nav item for this path, including pages nested under it (a case study under Case Studies). */
function findActiveItem(pathname: string) {
  return NAV_ITEMS.find((item) => item.href === pathname || (item.href !== '/' && pathname.startsWith(`${item.href}/`)))
}

/** Ids of the item's in-page sections, the ones the scroll spy tracks. */
function anchorIds(item: NavItem | undefined) {
  return item?.sections?.filter((section) => !section.href).map((section) => section.id) ?? []
}

function NavList({ onNavigate, variant }: { onNavigate: () => void; variant: NavVariant }) {
  const pathname = normalise(usePathname())
  const activeItem = findActiveItem(pathname)
  const showSections = variant === 'sidebar' && Boolean(activeItem?.sections?.length)
  const activeSection = useScrollSpy(anchorIds(activeItem), showSections)

  return (
    <ol className="space-y-0.5">
      {NAV_ITEMS.map((item, index) => (
        <li key={item.href}>
          <NavRow item={item} index={index} isActive={item === activeItem} variant={variant} onNavigate={onNavigate} />
          {showSections && item === activeItem && <SectionList item={item} activeSection={activeSection} />}
        </li>
      ))}
    </ol>
  )
}

function SocialRow({ size = 18 }: { size?: number }) {
  return (
    <ul className="flex items-center gap-1">
      {socialLinks.map((link) => {
        const Icon = link.icon
        const external = link.href.startsWith('http')
        return (
          <li key={link.label}>
            <a
              href={link.href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
              aria-label={external ? `${link.label} (opens in a new tab)` : link.label}
            >
              <Icon size={size} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

function Identity({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div>
      <Link
        href="/"
        onClick={onNavigate}
        className="text-[1.375rem] font-semibold tracking-[-0.02em] text-foreground transition-colors hover:text-accent-text"
      >
        Mike Attara
      </Link>
      <p className="mt-1 text-sm text-muted-foreground">{profile.role}</p>
      <p className="mt-4 font-mono text-[0.6875rem] leading-5 text-faint">{focusAreas.join(' · ')}</p>
    </div>
  )
}

/** Sidebar shortcut that builds and downloads the resume PDF. */
function ResumeButton() {
  return (
    <ResumeDownloadButton
      variant="unstyled"
      className="group mb-6 flex w-full items-center justify-between rounded-md border border-sidebar-border px-3 py-2.5 text-sm text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-muted/50"
    >
      {({ isGenerating }) => {
        const Icon = isGenerating ? Loader2 : FileText
        return (
          <>
            <span className="flex items-center gap-2">
              <Icon
                size={15}
                strokeWidth={1.75}
                className={cn('text-muted-foreground', isGenerating && 'animate-spin')}
                aria-hidden="true"
              />
              {isGenerating ? 'Generating…' : 'Download resume'}
            </span>
            <span className="font-mono text-[0.6875rem] text-faint group-hover:text-muted-foreground">PDF</span>
          </>
        )
      }}
    </ResumeDownloadButton>
  )
}

function Sidebar({ onNavigate: close }: { onNavigate: () => void }) {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-sidebar-border bg-sidebar md:flex lg:w-72">
      <div className="flex flex-1 flex-col overflow-y-auto px-6 pt-10 pb-6 lg:px-8">
        <Identity onNavigate={close} />

        <nav aria-label="Main navigation" className="mt-10 -ml-3">
          <NavList onNavigate={close} variant="sidebar" />
        </nav>

        <div className="mt-auto pt-10">
          <ResumeButton />

          <div className="flex items-center justify-between border-t border-sidebar-border pt-4">
            <div className="-ml-2.5">
              <SocialRow />
            </div>
            <ThemeToggle size="sm" />
          </div>
          <p className="mt-3 font-mono text-[0.6875rem] text-faint">{profile.location}</p>
        </div>
      </div>
    </aside>
  )
}

function MobileMenu({ onNavigate: close }: { onNavigate: () => void }) {
  const mobileNavRef = useRef<HTMLDivElement>(null)
  useFocusTrap(mobileNavRef, true, 'mobile-menu-toggle')

  return (
    <div
      ref={mobileNavRef}
      id="mobile-navigation"
      data-slot="mobile-menu"
      data-state="open"
      className="fixed inset-0 top-14 z-40 overflow-y-auto bg-background md:hidden"
    >
      <div className="page-enter flex min-h-full flex-col px-6 pt-8 pb-10">
        <nav aria-label="Mobile navigation" className="-ml-3">
          <NavList onNavigate={close} variant="mobile" />
        </nav>
        <div className="mt-auto space-y-4 border-t border-border pt-6">
          <p className="font-mono text-[0.6875rem] leading-5 text-faint">{focusAreas.join(' · ')}</p>
          <div className="-ml-2.5">
            <SocialRow size={20} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Navigation({ mobileMenuOpen, setMobileMenuOpen }: NavigationProps) {
  const close = () => setMobileMenuOpen(false)

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
      >
        Skip to main content
      </a>
      <Sidebar onNavigate={close} />
      {mobileMenuOpen && <MobileMenu onNavigate={close} />}
    </>
  )
}
