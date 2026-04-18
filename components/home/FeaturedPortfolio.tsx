import Link from 'next/link'
import Image from 'next/image'
import type { Project } from '@/lib/types'

interface FeaturedPortfolioProps {
  projects: Project[]
}

export function FeaturedPortfolio({ projects }: FeaturedPortfolioProps) {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-border-muted pb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-accent-400">
              Portfolio
            </p>
            <h2 className="font-heading text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-7xl">
              Selected <span className="italic text-accent-400">Projects</span>
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="group flex items-center gap-3 text-sm font-bold text-foreground transition-colors hover:text-accent-400"
          >
            Explore the full archive
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border transition-all group-hover:border-accent-400 group-hover:bg-accent-400 group-hover:text-background">
              <svg className="h-5 w-5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="mt-20 flex min-h-[400px] flex-col items-center justify-center rounded-[3rem] border border-border-muted bg-background-elevated p-12 text-center">
            <div className="relative mb-8 h-24 w-24">
              <div className="absolute inset-0 animate-ping rounded-full bg-accent-500/20" />
              <div className="relative flex h-full w-full items-center justify-center rounded-full border border-border bg-background text-accent-400">
                <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold text-foreground">No projects found</h3>
            <p className="mt-2 max-w-xs text-foreground-muted">
              Our latest work is currently being curated. Check back soon or visit Sanity Studio to add your own.
            </p>
          </div>
        ) : (
          <div className="mt-20 grid gap-x-8 gap-y-16 lg:grid-cols-12">
            {projects.map((project, index) => {
              const isLarge = index % 3 === 0
              return (
                <Link
                  key={project._id}
                  href={`/portfolio/${project.slug.current}`}
                  className={`group relative flex flex-col ${
                    isLarge ? 'lg:col-span-8' : 'lg:col-span-4'
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[2.5rem] bg-background-elevated shadow-2xl transition-all duration-500 group-hover:shadow-accent-500/20">
                    <Image
                      src={project.heroImage ?? '/placeholder.jpg'}
                      alt={project.title}
                      fill
                      className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                    />
                    
                    {/* Floating Info Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-foreground text-background shadow-2xl">
                        <span className="text-sm font-black uppercase tracking-widest">View</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 flex items-start justify-between px-2">
                    <div className="max-w-[80%]">
                      <div className="flex items-center gap-3">
                         {project.category && (
                           <span className="text-xs font-black uppercase tracking-[0.2em] text-accent-400">
                             {project.category}
                           </span>
                         )}
                         <span className="h-px w-8 bg-border" />
                         {project.client && (
                           <span className="text-xs font-bold text-foreground-subtle">{project.client}</span>
                         )}
                      </div>
                      <h3 className="mt-4 font-heading text-3xl font-bold text-foreground transition-colors group-hover:text-accent-400 lg:text-4xl">
                        {project.title}
                      </h3>
                    </div>
                    
                    <div className="mt-6 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border transition-all group-hover:border-accent-400 group-hover:bg-accent-400 group-hover:text-background">
                      <svg className="h-4 w-4 rotate-[-45deg] transition-transform group-hover:rotate-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
