import { useParams, Link, Navigate } from 'react-router-dom';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import SectionLabel from '../components/SectionLabel';
import SmartImage from '../components/SmartImage';
import { Button } from '../components/Button';
import { useCMS } from '../lib/store';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { data } = useCMS();
  const project = data.projects.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <>
      <Seo
        title={project.title}
        description={project.excerpt}
        path={`/projects/${project.slug}`}
        image={project.image}
      />

      <article className="pt-32 md:pt-40">
        <div className="mx-auto max-w-8xl px-6 md:px-10">
          <Reveal>
            <Link
              to="/projects"
              className="text-[12px] uppercase tracking-widest text-stone underline-grow"
            >
              ← All Projects
            </Link>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span className="px-3 py-1.5 text-[11px] uppercase tracking-ultra border border-forest text-forest">
                {project.category}
              </span>
              <span className="px-3 py-1.5 text-[11px] uppercase tracking-ultra border border-gold text-gold">
                {project.status}
              </span>
              {project.isIllustrative && (
                <span className="px-3 py-1.5 text-[11px] uppercase tracking-ultra border border-stone/40 text-stone">
                  Illustrative
                </span>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-8 max-w-4xl text-5xl leading-[1.05] md:text-7xl">
              {project.title}
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-stone md:text-xl">
              {project.excerpt}
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-16 md:mt-24">
            <SmartImage
              src={project.image}
              alt={project.imageAlt}
              wrapperClassName="aspect-[16/9] md:aspect-[21/9]"
              priority
            />
          </Reveal>
        </div>

        <div className="mx-auto max-w-8xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-4">
              <Reveal>
                <SectionLabel>Details</SectionLabel>
              </Reveal>
              <Reveal delay={0.06}>
                <dl className="mt-8 space-y-6">
                  <div>
                    <dt className="text-[11px] uppercase tracking-ultra text-stone">
                      Location
                    </dt>
                    <dd className="mt-2 text-lg">{project.location}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-ultra text-stone">
                      Status
                    </dt>
                    <dd className="mt-2 text-lg">{project.status}</dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <div className="md:col-span-7 md:col-start-6">
              <Reveal delay={0.08}>
                <SectionLabel>Objectives</SectionLabel>
              </Reveal>
              <ul className="mt-8 space-y-4">
                {project.objectives.map((o, i) => (
                  <Reveal key={o} delay={0.1 + i * 0.04} as="li">
                    <div className="flex gap-6 border-b border-charcoal/10 pb-4">
                      <span className="font-display text-gold">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <p className="text-lg leading-relaxed">{o}</p>
                    </div>
                  </Reveal>
                ))}
              </ul>

              <Reveal delay={0.2} className="mt-16">
                <SectionLabel>Expected Outcomes</SectionLabel>
              </Reveal>
              <ul className="mt-8 space-y-4">
                {project.outcomes.map((o) => (
                  <Reveal key={o} as="li">
                    <div className="flex gap-4">
                      <span className="text-gold">—</span>
                      <p className="text-lg leading-relaxed">{o}</p>
                    </div>
                  </Reveal>
                ))}
              </ul>

              {project.isIllustrative && (
                <Reveal delay={0.24} className="mt-12">
                  <p className="text-sm leading-relaxed text-stone italic">
                    This project is currently presented as illustrative
                    placeholder content. Verified details will be published
                    once confirmed.
                  </p>
                </Reveal>
              )}
            </div>
          </div>

          <Reveal delay={0.2} className="mt-20">
            <div className="flex flex-wrap gap-4">
              <Button to="/volunteer" variant="primary">
                Volunteer With Us
              </Button>
              <Button to="/projects" variant="secondary">
                Back to Projects
              </Button>
            </div>
          </Reveal>
        </div>
      </article>
    </>
  );
}