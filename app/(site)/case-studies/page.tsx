import { createMetadata } from '@/lib/metadata'
import CaseStudies from '@/components/case-studies'

export const metadata = createMetadata({
  title: 'Case Studies — Payment Reconciliation, Event-Driven Migration, Observability',
  description:
    'Three engineering problems in depth: rebuilding payment reconciliation on an event log, moving payment flows out of a monolith, and building observability from nothing.',
  path: '/case-studies',
  type: 'website',
})

export default function CaseStudiesPage() {
  return <CaseStudies />
}
