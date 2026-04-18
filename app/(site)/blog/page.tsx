import { client } from '@/lib/sanity/client'
import { postsQuery, categoriesQuery } from '@/lib/sanity/queries'
import { PostCard } from '@/components/blog/PostCard'
import type { Metadata } from 'next'
import type { Post, Category } from '@/lib/types'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Insights on web design, development, UI/UX, and digital strategy. Learn from the BerryDesign team.',
}

export const revalidate = 60

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([
    client.fetch<Post[]>(postsQuery),
    client.fetch<Category[]>(categoriesQuery),
  ])

  return (
    <div className="py-24">
      <div className="container">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h1 className="font-heading text-5xl font-bold text-slate-900">Blog</h1>
          <p className="mt-6 text-xl text-slate-600">
            Insights on web design, development, and digital strategy.
          </p>
        </div>

        {categories.length > 0 && (
          <div className="mb-12 flex flex-wrap justify-center gap-2">
            <a
              href="/blog"
              className="rounded-full bg-berry-600 px-4 py-2 text-sm font-semibold text-white"
              aria-current="page"
            >
              All
            </a>
            {categories.map((category) => (
              <a
                key={category._id}
                href={`/blog/category/${category.slug.current}`}
                className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-berry-600 hover:text-white"
              >
                {category.title}
              </a>
            ))}
          </div>
        )}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>

        {posts.length === 0 && (
          <div className="py-12 text-center text-slate-500">
            No posts published yet. Check back soon!
          </div>
        )}
      </div>
    </div>
  )
}
