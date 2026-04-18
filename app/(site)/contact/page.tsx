import { ContactForm } from '@/components/contact/ContactForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description: "Get in touch with BerryDesign. Let's discuss your web design project and create something amazing together.",
};

export default function ContactPage() {
  return (
    <div className="py-24">
      <div className="container max-w-5xl">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Info column */}
          <div>
            <h1 className="font-heading text-4xl font-bold text-slate-900 sm:text-5xl">
              Let&apos;s Work Together
            </h1>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              Have a project in mind? Send us a message and we&apos;ll respond within one business
              day with a clear plan and honest pricing.
            </p>

            <div className="mt-10 space-y-6">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-berry-50 text-berry-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Email</p>
                  <a
                    href="mailto:hello@berrydesign.online"
                    className="mt-1 block text-slate-600 hover:text-berry-600 transition-colors"
                  >
                    hello@berrydesign.online
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-berry-50 text-berry-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Location</p>
                  <p className="mt-1 text-slate-600">Cairo, Egypt</p>
                  <p className="text-sm text-slate-500">Available for remote projects worldwide</p>
                </div>
              </div>

              {/* Response time */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-berry-50 text-berry-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Response Time</p>
                  <p className="mt-1 text-slate-600">Within 1 business day</p>
                </div>
              </div>

              {/* Social */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-berry-50 text-berry-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Follow Us</p>
                  <div className="mt-2 flex gap-3">
                    {['LinkedIn', 'Twitter', 'Dribbble'].map((name) => (
                      <a
                        key={name}
                        href="#"
                        className="text-sm font-medium text-slate-500 hover:text-berry-600 transition-colors"
                      >
                        {name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className="rounded-2xl bg-slate-50 p-8 lg:p-10">
            <h2 className="mb-6 text-xl font-semibold text-slate-900">Send a Message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
