import Link from 'next/link'
import { Palette, Code, Smartphone, ShoppingCart } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Image from 'next/image'

interface ServiceItem {
  icon: LucideIcon
  title: string
  description: string
  href: string
  image: string
}

const services: ServiceItem[] = [
  {
    icon: Palette,
    title: 'Web Design',
    description: 'User-centric designs grounded in conversion principles — not just aesthetics.',
    href: '/services/web-design',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80',
  },
  {
    icon: Code,
    title: 'Web Development',
    description: 'Fast, scalable Next.js builds with clean code and no unnecessary dependencies.',
    href: '/services/web-development',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&q=80',
  },
  {
    icon: Smartphone,
    title: 'UI/UX Design',
    description: 'Interface design that reduces friction and keeps users on the path to action.',
    href: '/services/ui-ux-design',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a5638d48?w=400&q=80',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce',
    description: 'Online stores optimised for conversion, speed, and repeat customers.',
    href: '/services/e-commerce',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?w=400&q=80',
  },
]

export function ServicesSummary() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-12" data-animate-on-scroll>
          {/* Left: Sticky Header Content */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:h-fit animate-in">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-accent-400">
              What We Do
            </p>
            <h2 className="font-heading text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Our <span className="text-accent-400">Services</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-foreground-muted lg:text-xl">
              End-to-end web solutions designed to solve complex business challenges. We combine high-end design with robust technical implementation.
            </p>
            
            <div className="mt-10 hidden lg:block">
              <Link
                href="/services"
                className="group inline-flex items-center gap-3 text-base font-bold text-foreground transition-colors hover:text-accent-400"
              >
                Explore all services
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-all group-hover:border-accent-400 group-hover:bg-accent-400 group-hover:text-background">
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            </div>
          </div>

          {/* Right: Asymmetric Service Cards */}
          <div className="lg:col-span-7">
            <div className="grid gap-6 sm:grid-cols-2">
              {services.map((service, index) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className={`group relative flex flex-col overflow-hidden rounded-[2rem] border border-border bg-background-elevated p-8 transition-all duration-300 hover:bg-background-muted hover:shadow-2xl hover:shadow-accent-500/10 animate-in ${
                    index % 2 === 1 ? 'sm:translate-y-12' : ''
                  }`}
                  style={{ animationDelay: `${0.1 * (index + 1)}s` }}
                >
                  {/* Service Image */}
                  <div className="relative mb-6 h-40 w-full overflow-hidden rounded-2xl">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                  </div>

                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-950 text-accent-400 shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-accent-400 group-hover:text-background group-hover:shadow-lg group-hover:shadow-accent-400/20">
                    <service.icon className="h-7 w-7" />
                  </div>
                  
                  <h3 className="font-heading text-2xl font-bold text-foreground transition-colors group-hover:text-accent-400">
                    {service.title}
                  </h3>
                  
                  <p className="mt-4 flex-1 text-base leading-relaxed text-foreground-muted transition-colors group-hover:text-foreground">
                    {service.description}
                  </p>
                  
                  <div className="mt-8 flex items-center gap-2 text-sm font-bold text-accent-400 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    Learn more
                    <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>

                  {/* Subtle background number/decoration */}
                  <span className="absolute -right-4 -bottom-4 select-none text-8xl font-black text-border transition-colors group-hover:text-accent-950">
                    0{index + 1}
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-20 text-center lg:hidden">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border-2 border-border px-6 py-3 text-sm font-bold text-foreground-muted transition-all hover:border-accent-400 hover:text-accent-400"
              >
                View all services
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
