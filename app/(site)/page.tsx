import { createMetadata } from '@/lib/metadata'
import Home from '@/components/home'
import { profile } from '@/data/profile'

export const metadata = createMetadata({
  title: `${profile.name} — ${profile.role}`,
  description: profile.summary,
  path: '/',
  type: 'profile',
})

export default function HomePage() {
  return <Home />
}
