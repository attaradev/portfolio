import { createMetadata } from '@/lib/metadata'
import Hero from '@/components/hero'
import { profile } from '@/data/profile'

export const metadata = createMetadata({
  title: `${profile.name} — ${profile.role}`,
  description: profile.summary,
  path: '/',
  type: 'website',
})

export default function HomePage() {
  return <Hero />
}
