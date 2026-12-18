import { createMetadata } from '@/lib/metadata'
import Resume from '@/components/resume'

export const metadata = createMetadata({
  title: 'Resume — Mike Attara | Platform Engineer',
  description:
    'Platform engineer: AWS, Kubernetes, Terraform, CI/CD and cloud security, after seven years in backend and fintech. Downloadable PDF.',
  path: '/resume',
  type: 'profile',
})

export default function ResumePage() {
  return <Resume />
}
