import { profile } from '@/data/profile'
import { createMetadata } from '@/lib/metadata'
import Experience from '@/components/experience'

export const metadata = createMetadata({
  title: `Experience — Mike Attara | ${profile.role}`,
  description:
    "Platform engineering at Purple Wave Auction, payment systems at Wewire, Vodafone's AI assistant, and three years teaching before that.",
  path: '/experience',
  type: 'profile',
})

export default function ExperiencePage() {
  return <Experience />
}
