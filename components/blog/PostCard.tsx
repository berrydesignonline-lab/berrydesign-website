import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import type { Post } from '@/lib/types'

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/blog/${post.slug.current}`} className="group block">
      <div className="aspect-[16/9] overflow-hidden rounded-xl bg-background-elevated">
        <img
          src={post.coverImage ?? '/placeholder-blog.jpg'}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="mt-4">
        <span className="text-accent-400 text-sm font-medium">
          {post.category?.title ?? 'Uncategorized'}
        </span>
        <h2 className="group-hover:text-accent-400 mt-2 text-xl font-bold text-foreground transition-colors">
          {post.title}
        </h2>
        <p className="mt-2 line-clamp-2 text-foreground-muted">{post.excerpt}</p>
        <div className="mt-4 flex items-center gap-4 text-sm text-foreground-subtle">
          <span>{formatDate(post.publishedAt)}</span>
          <span>·</span>
          <span>{post.author}</span>
        </div>
      </div>
    </Link>
  )
}
