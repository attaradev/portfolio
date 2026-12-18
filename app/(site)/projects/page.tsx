import { createMetadata } from '@/lib/metadata'
import Projects from '@/components/projects'

export const metadata = createMetadata({
  title: 'Projects — Open Source & Platform Tooling',
  description:
    'Open source by Mike Attara: disposable test databases with personal data scrubbed (Ditto), reliable NATS JetStream messaging for Rails, supply-chain security checks, and Terraform on AWS.',
  path: '/projects',
})

export default function ProjectsPage() {
  return <Projects />
}
