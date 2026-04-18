import { client } from '@/lib/sanity/client';
import { servicesQuery } from '@/lib/sanity/queries';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { Service } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Web design and development services including UI/UX design, React development, and e-commerce solutions.',
};

export default async function ServicesPage() {
  const services = await client.fetch<Service[]>(servicesQuery);

  return (
    <div className="py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-heading text-5xl font-bold text-slate-900">Our Services</h1>
          <p className="mt-6 text-xl text-slate-600">
            We offer comprehensive web solutions to help your business thrive in the digital world.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service._id}
              href={`/services/${service.slug.current}`}
              className="group p-8 bg-slate-50 rounded-2xl hover:bg-berry-50 transition-colors"
            >
              <h2 className="text-2xl font-bold text-slate-900 group-hover:text-berry-600">
                {service.title}
              </h2>
              <p className="mt-4 text-slate-600">{service.summary}</p>
              <span className="mt-6 inline-block text-berry-600 font-semibold group-hover:underline">
                Learn more &rarr;
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
