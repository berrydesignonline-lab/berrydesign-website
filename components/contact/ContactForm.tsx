'use client';

import { useActionState } from 'react';
import { submitContactForm, type ContactFormState } from '@/lib/actions/contact';

const initialState: ContactFormState = { success: false };

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState);

  if (state.success) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-6 text-2xl font-bold text-foreground">Message Sent!</h3>
        <p className="mt-2 text-foreground-muted">We&apos;ll get back to you within 24 hours.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <div className="p-4 bg-red-900/30 text-red-400 rounded-lg">{state.error}</div>
      )}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-foreground">Name</label>
        <input type="text" name="name" id="name" required className="mt-1 block w-full rounded-lg border border-border bg-input-bg px-4 py-3 text-foreground placeholder:text-foreground-subtle focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/20 transition-colors" />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-foreground">Email</label>
        <input type="email" name="email" id="email" required className="mt-1 block w-full rounded-lg border border-border bg-input-bg px-4 py-3 text-foreground placeholder:text-foreground-subtle focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/20 transition-colors" />
      </div>
      <div>
        <label htmlFor="company" className="block text-sm font-medium text-foreground">Company (optional)</label>
        <input type="text" name="company" id="company" className="mt-1 block w-full rounded-lg border border-border bg-input-bg px-4 py-3 text-foreground placeholder:text-foreground-subtle focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/20 transition-colors" />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-foreground">Message</label>
        <textarea name="message" id="message" rows={5} required className="mt-1 block w-full rounded-lg border border-border bg-input-bg px-4 py-3 text-foreground placeholder:text-foreground-subtle focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/20 transition-colors resize-none" />
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="w-full py-4 px-6 text-base font-semibold text-background bg-accent-500 rounded-lg hover:bg-accent-400 disabled:opacity-50 transition-colors"
      >
        {isPending ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}
