import { createMetadata } from '@/lib/metadata'
import CaseStudies from '@/components/case-studies'

export const metadata = createMetadata({
  title: 'Case Studies — Some Problems Solved in Depth',
  description:
    'How each engineering problem was understood, investigated, discussed and solved: central sign-in, permission changes that survive failure, payment reconciliation, reliable NATS messaging, disposable test databases, outbound email and SMS, and signing-key rotation.',
  path: '/case-studies',
  type: 'website',
})

export default function CaseStudiesPage() {
  return <CaseStudies />
}
