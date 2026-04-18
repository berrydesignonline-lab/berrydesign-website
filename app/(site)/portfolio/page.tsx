import { client } from '@/lib/sanity/client';
import { projectsQuery } from '@/lib/sanity/queries';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import type { Project } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Explore our web design and development projects. From e-commerce to SaaS, see how we help businesses succeed online.',
};

export default async function PortfolioPage() {
  const projects = await client.fetch<Project[]>(projectsQuery);

  return (
    <div className="py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-heading text-5xl font-bold text-slate-900">Our Work</h1>
          <p className="mt-6 text-xl text-slate-600">
            A showcase of our recent projects, demonstrating our expertise in web design and development.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project._id}
              href={`/portfolio/${project.slug.current}`}
              className="group block bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-lifted transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.heroImage ?? '/placeholder.jpg'}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <span className="text-sm font-medium text-berry-600">{project.category}</span>
                <h2 className="mt-2 text-xl font-bold text-slate-900 group-hover:text-berry-600">
                  {project.title}
                </h2>
                {project.client && (
                  <p className="mt-1 text-sm text-slate-500">for {project.client}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
