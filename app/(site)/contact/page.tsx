import { createMetadata } from '@/lib/metadata'
import Contact from '@/components/contact'

export const metadata = createMetadata({
  title: 'Contact Mike Attara — Platform Engineer',
  description:
    'Open to senior platform, cloud infrastructure and reliability roles. Also happy to talk architecture, cloud security, speaking or open source. Replies within 48 hours.',
  path: '/contact',
})

export default function ContactPage() {
  return <Contact />
}
