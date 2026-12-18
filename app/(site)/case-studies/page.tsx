import { createMetadata } from '@/lib/metadata'
import CaseStudies from '@/components/case-studies'

export const metadata = createMetadata({
  title: 'Case Studies — Platform, Payments and Open Source',
  description:
    'Engineering problems in depth: central sign-in, permission changes that survive failure, payment reconciliation, reliable NATS messaging, disposable test databases, a monolith migration and observability.',
  path: '/case-studies',
  type: 'website',
})

export default function CaseStudiesPage() {
  return <CaseStudies />
}
