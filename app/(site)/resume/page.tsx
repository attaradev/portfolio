import { createMetadata } from '@/lib/metadata'
import Resume from '@/components/resume'

export const metadata = createMetadata({
  title: 'Resume — Mike Attara | Platform Engineer',
  description:
    'Platform engineer with seven years in software: AWS, Kubernetes, CI/CD and cloud security. Read it here or download the PDF.',
  path: '/resume',
  type: 'profile',
})

export default function ResumePage() {
  return <Resume />
}
