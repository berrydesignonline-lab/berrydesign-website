import { client } from '@/lib/sanity/client'
import { postsByCategoryQuery } from '@/lib/sanity/queries'
import { PostCard } from '@/components/blog/PostCard'
import type { Metadata } from 'next'
import type { Post, Category } from '@/lib/types'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const categories = await client.fetch<{ slug: string }[]>(
    `*[_type == "category"] { "slug": slug.current }`
  )
  return categories.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const posts = await client.fetch<Post[]>(postsByCategoryQuery, { slug })
  const category = posts[0]?.category
  if (!category) return { title: 'Category Not Found' }
  return {
    title: `${category.title} Articles`,
    description: category.description,
  }
}

export const revalidate = 60

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const posts = await client.fetch<Post[]>(postsByCategoryQuery, { slug })

  if (posts.length === 0) {
    return (
      <div className="py-24">
        <div className="container text-center">
          <h1 className="font-heading text-4xl font-bold text-slate-900">Category Not Found</h1>
          <p className="mt-4 text-slate-600">No posts in this category yet.</p>
        </div>
      </div>
    )
  }

  const category = posts[0].category

  return (
    <div className="py-24">
      <div className="container">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="text-berry-600 font-medium">Category</span>
          <h1 className="font-heading mt-4 text-5xl font-bold text-slate-900">{category?.title}</h1>
          {category?.description && (
            <p className="mt-6 text-xl text-slate-600">{category.description}</p>
          )}
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      </div>
    </div>
  )
}
