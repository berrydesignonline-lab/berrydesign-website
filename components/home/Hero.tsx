import Link from 'next/link'
import Image from 'next/image'

export function Hero() {
  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-background">
      {/* Hero Background Image with Overlay */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=2000&q=80"
          alt=""
          width={2000}
          height={800}
          className="object-cover opacity-[0.03]"
          priority
        />
      </div>

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, oklch(0.30 0.03 250) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
      
      {/* Gradient accents */}
      <div className="absolute -top-32 -right-32 -z-10 h-[480px] w-[480px] rounded-full bg-accent-950 blur-3xl" />

      <div className="container relative py-20 lg:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-2" data-animate-on-scroll>
          <div className="max-w-3xl animate-in">
            {/* Badge */}
            <div className="mb-8 inline-flex animate-fade-in items-center gap-2 rounded-full border border-accent-800 bg-accent-950 px-4 py-1.5 text-sm font-semibold text-accent-200">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400 animate-pulse" />
              Web Design & Development Agency — Cairo, Egypt
            </div>

            <h1 className="font-heading text-5xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-6xl lg:text-[5rem]">
              High-performance websites built to{' '}
              <span className="relative inline-block text-accent-400">
                grow your business
                <svg className="absolute -bottom-2 left-0 h-3 w-full text-accent-600/60" viewBox="0 0 358 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 9C118.5 3.5 239.5 3 355 9" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
                </svg>
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground-muted sm:text-xl">
              We design and build fast, beautiful websites with Next.js and Sanity CMS — from
              landing pages to full e-commerce stores. No templates. No shortcuts.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/portfolio"
                className="group inline-flex items-center gap-2 rounded-full bg-accent-500 px-8 py-4 text-base font-semibold text-background shadow-xl shadow-accent-500/20 transition-all hover:bg-accent-400 hover:scale-[1.02] active:scale-[0.98]"
              >
                See Our Work
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border-2 border-border bg-background-elevated px-8 py-4 text-base font-semibold text-foreground transition-all hover:border-accent-700 hover:text-accent-400 hover:bg-accent-950/30"
              >
                Get a Free Quote
              </Link>
            </div>

            <div className="mt-20 flex flex-wrap items-center gap-x-12 gap-y-6 border-t border-border-muted pt-10 opacity-50 grayscale transition-all hover:opacity-100 hover:grayscale-0">
              <p className="w-full text-[10px] font-black uppercase tracking-[0.2em] text-foreground-subtle lg:w-auto">Trusted by innovative brands</p>
              <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
                <div className="text-xl font-black tracking-tighter text-foreground">NEXUS</div>
                <div className="text-xl font-black tracking-tighter text-foreground">VANTAGE</div>
                <div className="text-xl font-black tracking-tighter text-foreground">CORE</div>
                <div className="text-xl font-black tracking-tighter text-foreground">AURA</div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block animate-in animate-in-delay-2">
            <div className="relative aspect-square w-full max-w-[28rem] ml-auto" style={{ position: 'relative' }}>
              {/* Main image frame */}
              <div className="relative h-full w-full overflow-hidden rounded-3xl border-4 border-border bg-background-elevated shadow-2xl shadow-black/20">
                <Image
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80"
                  alt="Web development coding on laptop"
                  width={800}
                  height={800}
                  className="h-full w-full object-cover"
                  sizes="(max-width: 1024px) 0px, 28rem"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </div>
              
              {/* Floating accent elements */}
              <div className="absolute -left-10 top-10 h-24 w-24 animate-bounce rounded-2xl bg-background-elevated p-4 shadow-xl shadow-accent-500/10 [animation-duration:3s]">
                <div className="flex h-full w-full items-center justify-center rounded-lg bg-accent-950">
                  <svg className="h-8 w-8 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
              </div>
              <div className="absolute -bottom-8 right-8 h-20 w-20 animate-bounce rounded-2xl bg-background-elevated p-4 shadow-xl shadow-accent-500/10 [animation-duration:4s]">
                <div className="flex h-full w-full items-center justify-center rounded-lg bg-accent-950">
                  <svg className="h-8 w-8 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
