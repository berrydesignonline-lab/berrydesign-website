import { client } from '@/lib/sanity/client';
import { serviceBySlugQuery } from '@/lib/sanity/queries';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { Service } from '@/lib/types';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const services = await client.fetch<Pick<Service, 'slug'>[]>(`*[_type == "service"] { "slug": slug.current }`);
  return (services ?? [])
    .filter((s) => s?.slug?.current)
    .map((s) => ({ slug: s.slug.current }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await client.fetch<Service>(serviceBySlugQuery, { slug });
  if (!service) return { title: 'Service Not Found' };
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = await client.fetch<Service>(serviceBySlugQuery, { slug });
  if (!service) notFound();

  return (
    <div className="py-24">
      <div className="container max-w-4xl">
        <h1 className="font-heading text-5xl font-bold text-slate-900">{service.title}</h1>
        <p className="mt-6 text-xl text-slate-600">{service.summary}</p>
        <div className="mt-12 prose prose-lg max-w-none">
          {service.description?.map((block) => (
            <p key={block._key}>{block.children?.map((c) => c.text).join('')}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
