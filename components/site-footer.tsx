import Link from 'next/link'

import { frame } from '@/components/ui/primitives'

const links = [
  { label: 'hello@attara.dev', href: 'mailto:hello@attara.dev' },
  { label: 'Resume', href: '/resume' },
  { label: 'GitHub', href: 'https://github.com/attaradev' },
  { label: 'Blog', href: 'https://attara.medium.com' },
]

export default function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className={`${frame} flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between`}>
        <p className="font-mono text-[0.6875rem] text-faint">© {new Date().getFullYear()} Mike Attara · attara.dev</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {links.map((link) => {
            const external = link.href.startsWith('http')
            const className = 'text-muted-foreground transition-colors duration-150 hover:text-foreground'
            return (
              <li key={link.label}>
                {link.href.startsWith('/') ? (
                  <Link href={link.href} className={className}>
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    className={className}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {link.label}
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </footer>
  )
}
