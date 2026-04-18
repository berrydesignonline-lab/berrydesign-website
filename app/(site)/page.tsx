import { client } from '@/lib/sanity/client'
import { featuredProjectsQuery, postsQuery } from '@/lib/sanity/queries'
import { Hero } from '@/components/home/Hero'
import { ServicesSummary } from '@/components/home/ServicesSummary'
import { FeaturedPortfolio } from '@/components/home/FeaturedPortfolio'
import { CTA } from '@/components/home/CTA'
import { BlogTeaser } from '@/components/home/BlogTeaser'
import type { Project, Post } from '@/lib/types'

export default async function HomePage() {
  const [featuredProjects, posts] = await Promise.all([
    client.fetch<Project[]>(featuredProjectsQuery),
    client.fetch<Post[]>(postsQuery),
  ])

  return (
    <>
      <Hero />
      <ServicesSummary />
      <FeaturedPortfolio projects={featuredProjects} />
      <CTA />
      <BlogTeaser posts={posts} />
    </>
  )
}
