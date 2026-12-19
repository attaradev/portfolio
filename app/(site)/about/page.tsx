import { profile } from '@/data/profile'
import { createMetadata } from '@/lib/metadata'
import About from '@/components/about'

export const metadata = createMetadata({
  title: `About Mike Attara — ${profile.role}`,
  description:
    'From teaching science and mathematics to software and platform engineering. How I work, what I know well, and the certifications behind it.',
  path: '/about',
  type: 'profile',
})

export default function AboutPage() {
  return <About />
}
