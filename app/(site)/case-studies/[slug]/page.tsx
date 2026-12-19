import { notFound } from 'next/navigation'

import Study from '@/components/study'
import { caseStudies } from '@/data/case-studies'
import { createMetadata } from '@/lib/metadata'

export const dynamicParams = false

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.id }))
}

function findStudy(slug: string) {
  return caseStudies.find((study) => study.id === slug)
}

export async function generateMetadata({ params }: PageProps<'/case-studies/[slug]'>) {
  const { slug } = await params
  const study = findStudy(slug)
  if (!study) return {}
  return createMetadata({
    title: `${study.navLabel} — Case Study`,
    description: `${study.title}. ${study.outcome}`,
    path: `/case-studies/${study.id}`,
    type: 'article',
  })
}

export default async function CaseStudyPage({ params }: PageProps<'/case-studies/[slug]'>) {
  const { slug } = await params
  const study = findStudy(slug)
  if (!study) notFound()
  return <Study study={study} />
}
