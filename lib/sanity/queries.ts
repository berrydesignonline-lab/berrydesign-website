import type { Project, Post, Category, Service, TeamMember } from '@/lib/types'

export const projectsQuery = `*[_type == "project"] | order(order asc) {
  _id,
  title,
  slug,
  client,
  category,
  tags,
  "heroImage": heroImage.asset->url,
  excerpt,
  featured
}` as const

export const featuredProjectsQuery =
  `*[_type == "project" && featured == true] | order(order asc)[0...4] {
  _id,
  title,
  slug,
  client,
  category,
  "heroImage": heroImage.asset->url,
  excerpt
}` as const

export const projectBySlugQuery = `*[_type == "project" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  client,
  category,
  tags,
  "heroImage": heroImage.asset->url,
  challenge,
  solution,
  results,
  "gallery": gallery[].asset->url,
  techStack,
  "nextProject": *[_type == "project" && order > ^.order] | order(order asc)[0] {
    title,
    "slug": slug.current
  }
}` as const

export const postsQuery = `*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  publishedAt,
  author,
  "category": category->{ _id, title, slug },
  tags,
  "coverImage": coverImage.asset->url,
  excerpt
}` as const

export const postBySlugQuery = `*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  publishedAt,
  author,
  "category": category->{ _id, title, slug, description },
  tags,
  "coverImage": coverImage.asset->url,
  excerpt,
  body
}` as const

export const postsByCategoryQuery =
  `*[_type == "post" && category->slug.current == $slug] | order(publishedAt desc) {
  _id,
  title,
  slug,
  publishedAt,
  "category": category->{ _id, title, slug },
  "coverImage": coverImage.asset->url,
  excerpt
}` as const

export const categoriesQuery = `*[_type == "category"] | order(title asc) {
  _id,
  title,
  slug,
  description
}` as const

export const servicesQuery = `*[_type == "service"] | order(order asc) {
  _id,
  title,
  slug,
  summary,
  icon
}` as const

export const serviceBySlugQuery = `*[_type == "service" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  summary,
  description,
  icon
}` as const

export const teamMembersQuery = `*[_type == "teamMember"] | order(order asc) {
  _id,
  name,
  role,
  bio,
  "photo": photo.asset->url,
  linkedIn
}` as const
