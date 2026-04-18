import { client } from '@/lib/sanity/client'
import { postBySlugQuery, postsQuery } from '@/lib/sanity/queries'
import { PortableTextRenderer } from '@/components/blog/PortableTextRenderer'
import { PostCard } from '@/components/blog/PostCard'
import { formatDate, calculateReadingTime } from '@/lib/utils'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import type { Metadata } from 'next'
import type { Post } from '@/lib/types'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = await client.fetch<{ slug: string | null }[]>(
    `*[_type == "post"] { "slug": slug.current }`
  )
  return (posts ?? [])
    .filter((p) => p?.slug)
    .map((p) => ({ slug: p.slug as string }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await client.fetch<Post>(postBySlugQuery, { slug })
  if (!post) return { title: 'Post Not Found' }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      publishedTime: post.publishedAt,
      authors: post.author ? [post.author] : undefined,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  }
}

export const revalidate = 60

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const [post, allPosts] = await Promise.all([
    client.fetch<Post>(postBySlugQuery, { slug }),
    client.fetch<Post[]>(postsQuery),
  ])

  if (!post) notFound()

  const relatedPosts = allPosts
    .filter((p) => p._id !== post._id && p.category?._id === post.category?._id)
    .slice(0, 3)

  const readingTime = post.body ? calculateReadingTime(post.body) : 1

  return (
    <article className="pb-24">
      <header className="bg-slate-50 py-24">
        <div className="container max-w-3xl">
          {post.category && (
            <span className="text-berry-600 font-medium">{post.category.title}</span>
          )}
          <h1 className="font-heading mt-4 text-4xl font-bold text-slate-900 lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-6 text-xl text-slate-600">{post.excerpt}</p>
          <div className="mt-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-200 text-lg font-semibold text-slate-600">
              {post.author?.charAt(0) ?? 'A'}
            </div>
            <div>
              <p className="font-medium text-slate-900">{post.author}</p>
              <p className="text-sm text-slate-500">
                {formatDate(post.publishedAt)} · {readingTime} min read
              </p>
            </div>
          </div>
        </div>
      </header>

      {post.coverImage && (
        <div className="container mt-12 max-w-4xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
            <Image src={post.coverImage} alt={post.title} fill className="object-cover" priority />
          </div>
        </div>
      )}

      <div className="container mt-12 max-w-3xl">
        <div className="prose prose-lg max-w-none">
          {post.body && <PortableTextRenderer content={post.body} />}
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="mt-12 border-t border-slate-200 pt-8">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {relatedPosts.length > 0 && (
        <div className="container mt-24">
          <h2 className="font-heading mb-12 text-3xl font-bold text-slate-900">Related Posts</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {relatedPosts.map((relatedPost) => (
              <PostCard key={relatedPost._id} post={relatedPost} />
            ))}
          </div>
        </div>
      )}
    </article>
  )
}
