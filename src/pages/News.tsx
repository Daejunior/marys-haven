import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import SectionLabel from '../components/SectionLabel';
import PageHero from '../components/PageHero';
import SmartImage from '../components/SmartImage';
import { useCMS } from '../lib/store';

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function News() {
  const { data } = useCMS();
  const published = data.newsletter.filter((a) => a.status === 'published');
  const featured = published.find((a) => a.featured) ?? published[0];
  const rest = published.filter((a) => a.slug !== featured?.slug);

  return (
    <>
      <Seo
        title="News and Updates"
        description="Stories, perspectives and updates from Mary's Haven of Hope International Foundation."
        path="/news"
        image="/assets/logo-seal.png"
      />

      <PageHero
        label="News & Updates"
        title="A journal of hope."
        subtitle="Stories, perspectives and updates from the foundation's work."
        image="/assets/packages.jpg"
        imageAlt="Community members raising packages received through the foundation’s outreach"
      />

      {featured && (
        <section className="bg-ivory py-20 md:py-28">
          <div className="mx-auto max-w-8xl px-6 md:px-10">
            <Reveal>
              <SectionLabel>Featured Story</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <Link
                to={`/news/${featured.slug}`}
                className="group mt-10 grid gap-10 md:grid-cols-12 md:gap-16"
              >
                <div className="md:col-span-7">
                  <SmartImage
                    src={featured.image}
                    alt={featured.imageAlt}
                    wrapperClassName="aspect-[16/10]"
                    className="transition-transform duration-700 ease-lux group-hover:scale-105"
                  />
                </div>
                <div className="md:col-span-5">
                  <p className="text-[11px] uppercase tracking-ultra text-gold">
                    {featured.category}
                  </p>
                  <h2 className="mt-4 text-3xl leading-tight md:text-5xl underline-grow">
                    {featured.title}
                  </h2>
                  <p className="mt-6 text-base leading-relaxed text-stone">
                    {featured.excerpt}
                  </p>
                  <p className="mt-8 text-[11px] uppercase tracking-ultra text-stone">
                    {fmtDate(featured.date)} · {featured.readMinutes} min read
                  </p>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section className="bg-ivory pb-28 md:pb-40">
          <div className="mx-auto max-w-8xl px-6 md:px-10">
            <Reveal>
              <SectionLabel>Recent Updates</SectionLabel>
            </Reveal>
            <div className="mt-16 grid gap-10 md:grid-cols-2">
              {rest.map((a, i) => (
                <Reveal key={a.slug} delay={i * 0.06}>
                  <Link to={`/news/${a.slug}`} className="group block">
                    <SmartImage
                      src={a.image}
                      alt={a.imageAlt}
                      wrapperClassName="aspect-[16/10] mb-6"
                      className="transition-transform duration-700 ease-lux group-hover:scale-105"
                    />
                    <p className="text-[11px] uppercase tracking-ultra text-gold">
                      {a.category}
                    </p>
                    <h3 className="mt-3 text-2xl leading-tight underline-grow">
                      {a.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone">
                      {a.excerpt}
                    </p>
                    <p className="mt-4 text-[11px] uppercase tracking-ultra text-stone">
                      {fmtDate(a.date)} · {a.readMinutes} min read
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {published.length === 0 && (
        <section className="bg-ivory py-28 text-center">
          <p className="text-stone">No published issues yet.</p>
        </section>
      )}
    </>
  );
}