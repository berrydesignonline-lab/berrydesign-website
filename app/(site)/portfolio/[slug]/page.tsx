import { client } from '@/lib/sanity/client';
import { projectBySlugQuery } from '@/lib/sanity/queries';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { Project } from '@/lib/types';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const projects = await client.fetch<Pick<Project, 'slug'>[]>(`*[_type == "project"] { "slug": slug.current }`);
  return (projects ?? [])
    .filter((p) => p?.slug?.current)
    .map((p) => ({ slug: p.slug.current }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await client.fetch<Project>(projectBySlugQuery, { slug });
  if (!project) return { title: 'Project Not Found' };
  return {
    title: project.title,
    description: project.challenge,
    openGraph: {
      images: [project.heroImage ?? ''],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await client.fetch<Project>(projectBySlugQuery, { slug });
  if (!project) notFound();

  return (
    <article className="pb-24">
      <div className="relative h-[60vh] min-h-[400px]">
        <Image
          src={project.heroImage ?? '/placeholder.jpg'}
          alt={project.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-16 container text-white">
          <span className="text-sm font-medium text-berry-300">{project.category}</span>
          <h1 className="mt-2 font-heading text-4xl lg:text-5xl font-bold">{project.title}</h1>
          {project.client && <p className="mt-2 text-xl">for {project.client}</p>}
        </div>
      </div>

      <div className="container mt-16 max-w-5xl">
        {project.techStack && project.techStack.length > 0 && (
          <div className="mb-12">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech: string) => (
                <span key={tech} className="px-3 py-1 bg-slate-100 rounded-full text-sm font-medium text-slate-700">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {project.challenge && (
          <section className="mb-16">
            <h2 className="font-heading text-3xl font-bold text-slate-900 mb-6">The Challenge</h2>
            <p className="text-lg text-slate-600 leading-relaxed">{project.challenge}</p>
          </section>
        )}

        {project.solution && (
          <section className="mb-16">
            <h2 className="font-heading text-3xl font-bold text-slate-900 mb-6">The Solution</h2>
            <p className="text-lg text-slate-600 leading-relaxed">{project.solution}</p>
          </section>
        )}

        {project.gallery && project.gallery.length > 0 && (
          <section className="mb-16">
            <h2 className="font-heading text-3xl font-bold text-slate-900 mb-6">Gallery</h2>
            <div className="grid grid-cols-2 gap-4">
              {project.gallery.map((image: string, i: number) => (
                <div key={i} className="relative aspect-video rounded-xl overflow-hidden bg-slate-100">
                  <Image src={image} alt={`${project.title} screenshot ${i + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </section>
        )}

        {project.results && project.results.length > 0 && (
          <section className="mb-16 bg-slate-50 -mx-8 px-8 py-12 rounded-2xl">
            <h2 className="font-heading text-3xl font-bold text-slate-900 mb-6">Results</h2>
            <ul className="space-y-4">
              {project.results.map((result: string, i: number) => (
                <li key={i} className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-berry-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg text-slate-700">{result}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.nextProject && (
          <section className="mt-16 pt-16 border-t border-slate-200">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Next Project</h3>
            <Link href={`/portfolio/${project.nextProject.slug.current}`} className="group block">
              <h4 className="text-2xl font-bold text-slate-900 group-hover:text-berry-600 transition-colors">
                {project.nextProject.title}
              </h4>
              <span className="mt-2 inline-block text-berry-600 font-semibold group-hover:underline">
                View case study &rarr;
              </span>
            </Link>
          </section>
        )}
      </div>
    </article>
  );
}
