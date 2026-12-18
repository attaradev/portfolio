import { createMetadata } from '@/lib/metadata'
import About from '@/components/about'

export const metadata = createMetadata({
  title: 'About Mike Attara — Platform Engineer',
  description:
    'From teaching science and mathematics to payment systems to platform engineering. How I work, what I know well, and the certifications behind it.',
  path: '/about',
  type: 'profile',
})

export default function AboutPage() {
  return <About />
}
