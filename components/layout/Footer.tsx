'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Linkedin, Twitter, Dribbble, ChevronUp } from 'lucide-react'

const footerNavigation = {
  services: [
    { name: 'Web Design', href: '/services/web-design' },
    { name: 'Web Development', href: '/services/web-development' },
    { name: 'UI/UX Design', href: '/services/ui-ux-design' },
    { name: 'E-commerce', href: '/services/e-commerce' },
  ],
  company: [
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ],
  social: [
    { name: 'LinkedIn', href: '#', icon: Linkedin },
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'Dribbble', href: '#', icon: Dribbble },
  ],
}

export function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-background text-foreground">
      <div className="container py-24 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Brand + Social */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block">
              <span className="font-heading text-4xl lg:text-5xl font-bold tracking-tight">
                <span className="text-accent-400">Berry</span>
                <span className="text-foreground">Design</span>
              </span>
            </Link>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground-muted">
              Professional web design and development agency creating beautiful,
              high-performance websites.
            </p>

            <div className="mt-10 flex gap-4">
              {footerNavigation.social.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background-elevated text-foreground-muted transition-all duration-300 hover:border-accent-400 hover:bg-accent-400 hover:text-background focus-visible:outline-2 focus-visible:outline-accent-400 focus-visible:outline-offset-2"
                  aria-label={`Visit our ${item.name} page`}
                >
                  <item.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="mb-8 text-xs font-bold uppercase tracking-wider text-foreground-subtle">
              Services
            </h3>
            <ul className="space-y-4">
              {footerNavigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-base text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="mb-8 text-xs font-bold uppercase tracking-wider text-foreground-subtle">
              Company
            </h3>
            <ul className="space-y-4">
              {footerNavigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-base text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-8 text-xs font-bold uppercase tracking-wider text-foreground-subtle">
              Get in Touch
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:hello@berrydesign.online"
                  className="text-base text-foreground-muted transition-colors hover:text-foreground"
                >
                  hello@berrydesign.online
                </a>
              </li>
              <li>
                <span className="text-base text-foreground-muted">Cairo, Egypt</span>
              </li>
            </ul>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent-500 px-6 py-3.5 text-sm font-bold text-background transition-all hover:bg-accent-400 hover:scale-[1.02]"
            >
              Start a Project
              <ChevronUp className="h-3.5 w-3.5 rotate-[-45deg] transition-transform group-hover:rotate-0" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-foreground-subtle sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} BerryDesign. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="transition-colors hover:text-foreground">Privacy</Link>
            <Link href="#" className="transition-colors hover:text-foreground">Terms</Link>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed right-8 bottom-8 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent-500 text-background shadow-lg transition-all duration-300 hover:scale-110 hover:bg-accent-400 focus-visible:outline-2 focus-visible:outline-accent-400 focus-visible:outline-offset-2"
          aria-label="Back to top"
        >
          <ChevronUp className="h-6 w-6" />
        </button>
      )}
    </footer>
  )
}
