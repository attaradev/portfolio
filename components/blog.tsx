import PostList from '@/components/post-list'
import { ButtonLink, PageHeader, Section, frame } from '@/components/ui/primitives'
import { posts, postsByYear, writingProfileUrl } from '@/data/writing'

export default function Blog() {
  return (
    <div className={`${frame} page-enter pt-16 sm:pt-24`}>
      <PageHeader
        index="06"
        label="Blog"
        title="Notes from building platforms."
        lead={`${posts.length} posts on cloud security, delivery pipelines, testing and software architecture, published on Medium.`}
      >
        <ButtonLink href={writingProfileUrl} variant="secondary">
          Follow on Medium
        </ButtonLink>
      </PageHeader>

      {postsByYear.map(({ year, posts: yearPosts }) => (
        <Section
          key={year}
          id={`posts-${year}`}
          title={year}
          aside={
            <span className="font-mono text-[0.75rem] text-faint tabular">
              {yearPosts.length} {yearPosts.length === 1 ? 'post' : 'posts'}
            </span>
          }
        >
          <PostList posts={yearPosts} />
        </Section>
      ))}
    </div>
  )
}
