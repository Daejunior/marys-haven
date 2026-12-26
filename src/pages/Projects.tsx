import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import SectionLabel from '../components/SectionLabel';
import PageHero from '../components/PageHero';
import SmartImage from '../components/SmartImage';
import { useCMS } from '../lib/store';
import type { Project } from '../lib/data';

const CATEGORIES = [
  'All',
  'Care',
  'Education',
  'Health',
  'Family',
  'Mentorship',
  'Transition',
] as const;

export default function Projects() {
  const { data } = useCMS();
  const [filter, setFilter] = useState<string>('All');

  const filtered = useMemo<Project[]>(
    () =>
      filter === 'All'
        ? data.projects
        : data.projects.filter((p) => p.category === filter),
    [filter, data.projects]
  );

  return (
    <>
      <Seo
        title="Our Projects"
        description="Programmes and initiatives from Mary's Haven of Hope International Foundation — designed for real outcomes."
        path="/projects"
        image="/assets/logo-seal.png"
      />

      <PageHero
        label="Our Projects"
        title="Programmes designed for real outcomes."
        subtitle="Each initiative is built around a clear objective and a measurable outcome."
        image="/assets/girls-reading.jpg"
        imageAlt="Schoolchildren holding learning materials distributed by the foundation"
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-8xl px-6 md:px-10">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  aria-pressed={filter === cat}
                  className={`px-5 py-2.5 text-[12px] uppercase tracking-widest border transition-colors ${
                    filter === cat
                      ? 'bg-forest text-ivory border-forest'
                      : 'bg-transparent text-charcoal border-charcoal/20 hover:border-forest'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <Link to={`/projects/${p.slug}`} className="group block">
                  <SmartImage
                    src={p.image}
                    alt={p.imageAlt}
                    wrapperClassName="aspect-[4/5] mb-6"
                    className="transition-transform duration-700 ease-lux group-hover:scale-105"
                  />
                  <div className="flex items-center gap-2">
                    <p className="text-[11px] uppercase tracking-ultra text-gold">
                      {p.category}
                    </p>
                    <span className="text-stone/60">·</span>
                    <p className="text-[11px] uppercase tracking-ultra text-stone">
                      {p.status}
                    </p>
                  </div>
                  <h3 className="mt-3 text-2xl leading-tight underline-grow">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone">
                    {p.excerpt}
                  </p>
                  <p className="mt-4 text-xs uppercase tracking-widest text-stone">
                    {p.location}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-16 text-center text-stone">
              No projects in this category yet.
            </p>
          )}
        </div>
      </section>
    </>
  );
}