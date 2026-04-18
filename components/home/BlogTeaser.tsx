import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import type { Post } from '@/lib/types'

interface BlogTeaserProps {
  posts: Post[]
}

export function BlogTeaser({ posts }: BlogTeaserProps) {
  return (
    <section className="bg-background py-24 text-foreground lg:py-32">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-border-muted pb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-accent-400">
              Blog
            </p>
            <h2 className="font-heading text-5xl font-bold leading-tight text-foreground sm:text-6xl lg:text-8xl">
              Latest <span className="italic text-accent-400">Insights</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-foreground-muted lg:text-xl">
              Web design, development, and digital strategy from our team.
            </p>
          </div>
          <Link
            href="/blog"
            className="group flex items-center gap-3 text-sm font-bold text-foreground transition-colors hover:text-accent-400"
          >
            View all articles
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-all group-hover:border-accent-400 group-hover:bg-accent-400 group-hover:text-background">
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="mt-20 flex min-h-[300px] flex-col items-center justify-center rounded-[2.5rem] border border-border-muted bg-background-elevated p-12 text-center backdrop-blur-sm">
            <div className="relative mb-8 h-20 w-20">
              <div className="absolute inset-0 animate-ping rounded-full bg-accent-500/20" />
              <div className="relative flex h-full w-full items-center justify-center rounded-full border border-border bg-background text-accent-400">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-heading font-bold text-foreground">No articles yet</h3>
            <p className="mt-3 max-w-md text-foreground-muted">
              Our journal is currently empty. Check back soon for insights on web design and development.
            </p>
          </div>
        ) : (
          <div className="mt-20 flex flex-col gap-12">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post._id}
                href={`/blog/${post.slug.current}`}
                className="group relative grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.5fr]"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-background-elevated">
                  {post.coverImage ? (
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-background">
                      <svg className="h-12 w-12 text-foreground-subtle" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                      </svg>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>

                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-4">
                    {post.category && (
                      <span className="text-xs font-black uppercase tracking-[0.2em] text-accent-400">
                        {post.category.title}
                      </span>
                    )}
                    <span className="h-px w-6 bg-border flex-shrink-0" />
                    <div className="flex items-center gap-2 text-sm font-bold text-foreground-muted">
                      {post.author && (
                        <>
                          <span className="text-foreground">{post.author}</span>
                          <span className="text-foreground-subtle">•</span>
                        </>
                      )}
                      {post.publishedAt && (
                        <time>{formatDate(post.publishedAt)}</time>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 font-heading text-2xl font-bold leading-tight text-foreground transition-colors duration-300 group-hover:text-accent-400 sm:text-3xl lg:text-4xl">
                    {post.title}
                  </h3>

                  {post.excerpt && (
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg">
                      {post.excerpt}
                    </p>
                  )}

                  <div className="mt-8 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-foreground-muted transition-all group-hover:border-accent-400 group-hover:bg-accent-400 group-hover:text-background">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                    <span className="text-sm font-bold text-foreground-subtle group-hover:text-foreground transition-colors">
                      Read article
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
