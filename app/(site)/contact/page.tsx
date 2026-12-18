import { profile } from '@/data/profile'
import { createMetadata } from '@/lib/metadata'
import Contact from '@/components/contact'

export const metadata = createMetadata({
  title: `Contact Mike Attara — ${profile.role}`,
  description:
    'Talk to me about platform or software engineering, cloud security, architecture, speaking or open source. Replies within 48 hours.',
  path: '/contact',
})

export default function ContactPage() {
  return <Contact />
}
