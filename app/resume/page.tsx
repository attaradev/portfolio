import type { Metadata } from 'next'
import Link from 'next/link'

// The resume page was folded into /experience (which has the PDF download). This static stub
// keeps old /resume links working on GitHub Pages, which can't do server redirects.
export const metadata: Metadata = {
  title: 'Resume — Mike Attara',
  robots: { index: false, follow: true },
  alternates: { canonical: '/experience/' },
}

export default function ResumeRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/experience/" />
      <p style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
        The resume is now on the <Link href="/experience/">Experience page</Link>.
      </p>
    </>
  )
}
