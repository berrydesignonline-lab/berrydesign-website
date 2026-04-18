import Link from 'next/link'

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-accent-600 py-24">
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent-400/50 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-accent-700/60 blur-3xl" />

      <div className="container relative text-center">
        <h2 className="font-heading text-4xl font-bold text-background sm:text-5xl">
          Ready to start your project?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-background/80">
          Tell us about what you&apos;re building. We&apos;ll respond within one business day with
          a clear plan and honest pricing.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-background px-8 py-4 text-base font-semibold text-accent-700 shadow-lg transition-all hover:bg-background/90 hover:-translate-y-0.5"
          >
            Get a Free Quote
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-background/60 px-8 py-4 text-base font-semibold text-background transition-all hover:border-background hover:bg-background/10"
          >
            See Our Work
          </Link>
        </div>
        <p className="mt-8 text-sm text-background/60">
          No commitment required · Free consultation · Based in Cairo, Egypt
        </p>
      </div>
    </section>
  )
}
