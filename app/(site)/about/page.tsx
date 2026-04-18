import { client } from '@/lib/sanity/client';
import { teamMembersQuery } from '@/lib/sanity/queries';
import Image from 'next/image';
import type { Metadata } from 'next';
import type { TeamMember } from '@/lib/types';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about BerryDesign - a web design agency focused on creating beautiful, high-performance websites.',
};

export default async function AboutPage() {
  const teamMembers = await client.fetch<TeamMember[]>(teamMembersQuery);

  return (
    <div className="pb-24">
      <div className="bg-berry-600 py-24">
        <div className="container max-w-4xl text-center text-white">
          <h1 className="font-heading text-5xl font-bold">About BerryDesign</h1>
          <p className="mt-6 text-xl text-berry-100">
            We are a web design agency dedicated to creating beautiful, high-performance websites that help businesses succeed online.
          </p>
        </div>
      </div>

      <div className="py-24">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Story</h2>
          <div className="prose prose-lg">
            <p>
              BerryDesign was founded with a simple mission: to create websites that not only look beautiful but also drive real business results. We believe that great design is invisible - it should guide users naturally toward their goals without friction.
            </p>
            <p>
              Our team combines expertise in design, development, and digital strategy to deliver comprehensive solutions. We work with businesses of all sizes, from startups to established enterprises, helping them establish and strengthen their online presence.
            </p>
          </div>
        </div>
      </div>

      {teamMembers.length > 0 && (
        <div className="bg-slate-50 py-24">
          <div className="container">
            <h2 className="text-4xl font-bold text-slate-900 text-center mb-16">Meet the Team</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
              {teamMembers.map((member) => (
                <div key={member._id} className="text-center">
                  <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden bg-slate-200">
                    {member.photo ? (
                      <Image src={member.photo} alt={member.name} fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl text-slate-400">
                        {member.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-slate-900">{member.name}</h3>
                  <p className="mt-1 text-berry-600 font-medium">{member.role}</p>
                  {member.bio && <p className="mt-4 text-slate-600">{member.bio}</p>}
                  {member.linkedIn && (
                    <a href={member.linkedIn} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-berry-600 hover:underline">
                      LinkedIn Profile
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
