import type { PortableTextBlock } from '@portabletext/types'

export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    url: string
  }
  hotspot?: {
    x: number
    y: number
  }
}

export interface Category {
  _id: string
  title: string
  slug: { current: string }
  description?: string
}

export interface Service {
  _id: string
  title: string
  slug: { current: string }
  summary?: string
  description?: PortableTextBlock[]
  icon?: string
  order?: number
}

export interface TeamMember {
  _id: string
  name: string
  role?: string
  bio?: string
  photo?: string
  linkedIn?: string
  order?: number
}

export interface Project {
  _id: string
  title: string
  slug: { current: string }
  client?: string
  category?: string
  tags?: string[]
  heroImage?: string
  challenge?: string
  solution?: string
  results?: string[]
  gallery?: string[]
  techStack?: string[]
  featured?: boolean
  order?: number
  excerpt?: string
  nextProject?: {
    title: string
    slug: { current: string }
  }
}

export interface Post {
  _id: string
  title: string
  slug: { current: string }
  publishedAt: string
  author?: string
  category?: Category
  tags?: string[]
  coverImage?: string
  excerpt?: string
  body?: PortableTextBlock[]
}

export interface SiteSettings {
  logo?: string
  siteName?: string
  seoDefault?: {
    title?: string
    description?: string
  }
  socialLinks?: {
    linkedin?: string
    twitter?: string
    instagram?: string
    dribbble?: string
    behance?: string
  }
  ctaText?: string
}
