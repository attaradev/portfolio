import type { Post } from '@/types/content'

/**
 * Published posts, newest first. The blog is on Medium at attara.medium.com;
 * source feed https://attara.medium.com/feed (same as https://medium.com/feed/@attara, read
 * 2026-12-18). Posts live at https://attara.medium.com/<medium-slug>. Keep titles, slugs and
 * dates exactly as published; topics come from each post's Medium tags. Never add a post
 * that is not live.
 */
export const writingProfileUrl = 'https://attara.medium.com'

export const posts: Post[] = [
  {
    title: 'Your Tests Don’t Fail Randomly — Your Database Strategy Is Broken',
    url: 'https://attara.medium.com/your-tests-dont-fail-randomly-your-database-strategy-is-broken-a6e849a003dd',
    date: '2026-04-04',
    topics: ['Testing', 'DevOps', 'Relational databases'],
  },
  {
    title: 'Ruby 4.0.0: Ruby Box, ZJIT, and a bigger push toward scalable Ruby',
    url: 'https://attara.medium.com/ruby-4-0-0-ruby-box-zjit-and-a-bigger-push-toward-scalable-ruby-48ae68b128b3',
    date: '2026-01-23',
    topics: ['Ruby', 'Ruby Box', 'Ractor'],
  },
  {
    title: 'Stop Using AWS Access Keys in GitHub Actions',
    url: 'https://attara.medium.com/stop-using-aws-access-keys-in-github-actions-abb82c87f4e6',
    date: '2026-01-07',
    topics: ['AWS', 'GitHub Actions', 'OIDC'],
  },
  {
    title: 'A Lightweight Detection & Response Loop on AWS',
    url: 'https://attara.medium.com/a-lightweight-detection-response-loop-on-aws-0abbe1bb1400',
    date: '2026-01-07',
    topics: ['Cloud security', 'Amazon GuardDuty', 'AWS Lambda'],
  },
  {
    title: 'The Future of Software Architecture: Designing for Humans, Systems, and the Unknown',
    url: 'https://attara.medium.com/the-future-of-software-architecture-designing-for-humans-systems-and-the-unknown-31f300fead8c',
    date: '2025-08-27',
    topics: ['Software architecture', 'Systems thinking'],
  },
  {
    title: 'Architectural Decision Records: How to Scale Clarity Without Slowing Down',
    url: 'https://attara.medium.com/architectural-decision-records-how-to-scale-clarity-without-slowing-down-e51d43b49336',
    date: '2025-08-05',
    topics: ['Architecture decisions', 'Team collaboration'],
  },
  {
    title: 'Event-Driven Everything: How to Think (and Build) in Events Instead of Requests',
    url: 'https://attara.medium.com/event-driven-everything-how-to-think-and-build-in-events-instead-of-requests-617f63ca6164',
    date: '2025-08-04',
    topics: ['Event-driven architecture', 'Observability'],
  },
  {
    title: 'Fast, Good, Cheap: Navigating the Software Tradeoff Triangle',
    url: 'https://attara.medium.com/fast-good-cheap-navigating-the-software-tradeoff-triangle-18167a6fa274',
    date: '2025-08-02',
    topics: ['Trade-off analysis', 'Product development'],
  },
  {
    title: 'Architecting for Multi-Tenancy: One System, Many Customers',
    url: 'https://attara.medium.com/architecting-for-multi-tenancy-one-system-many-customers-639ec196d75d',
    date: '2025-08-02',
    topics: ['Multi-tenant architecture', 'Software architecture'],
  },
  {
    title: 'Data Strategy as Architecture: Structuring for Insights, Not Just Storage',
    url: 'https://attara.medium.com/data-strategy-as-architecture-structuring-for-insights-not-just-storage-1faeb7a86941',
    date: '2025-07-18',
    topics: ['Data strategy', 'Distributed systems'],
  },
]

/** Posts grouped by publication year, newest year first (posts are already newest first). */
export const postsByYear: { year: string; posts: Post[] }[] = []
for (const post of posts) {
  const year = post.date.slice(0, 4)
  const group = postsByYear.at(-1)
  if (group?.year === year) group.posts.push(post)
  else postsByYear.push({ year, posts: [post] })
}
