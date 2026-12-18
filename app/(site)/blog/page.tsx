import { createMetadata } from '@/lib/metadata'
import Blog from '@/components/blog'

export const metadata = createMetadata({
  title: 'Blog — Cloud Security, Delivery and Architecture',
  description:
    'Posts by Mike Attara on AWS security, GitHub Actions, test data strategy, event-driven and multi-tenant architecture, and architectural decision records.',
  path: '/blog',
})

export default function BlogPage() {
  return <Blog />
}
