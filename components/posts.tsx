import { ArrowNudge } from '@/components/ui/button'
import { Tag } from '@/components/ui/typography'
import type { Post } from '@/types/content'

const postDate = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

/** Published posts as a ruled list; each row opens the post on blog.attara.dev in a new tab. */
export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ol className="border-t border-border">
      {posts.map((post) => (
        <li key={post.url} className="border-b border-border">
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[7rem_1fr_auto]"
          >
            <time dateTime={post.date} className="font-mono text-[0.75rem] text-faint tabular sm:pt-1">
              {postDate.format(new Date(post.date))}
            </time>
            <span>
              <span className="block font-medium text-foreground text-pretty transition-colors group-hover:text-accent-text">
                {post.title}
              </span>
              <span className="mt-2.5 flex flex-wrap gap-1.5">
                {post.topics.map((topic) => (
                  <Tag key={topic}>{topic}</Tag>
                ))}
              </span>
            </span>
            <ArrowNudge className="hidden text-faint group-hover:text-foreground sm:mt-1 sm:block" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ol>
  )
}
