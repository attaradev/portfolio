import type { Metadata } from 'next'
import Link from 'next/link'

// About was folded into the home page. This static stub keeps old /about links working on
// GitHub Pages, which can't do server redirects.
export const metadata: Metadata = {
  title: 'About — Mike Attara',
  robots: { index: false, follow: true },
  alternates: { canonical: '/' },
}

export default function AboutRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/#story" />
      <p style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
        About is now on the <Link href="/#story">home page</Link>.
      </p>
    </>
  )
}
