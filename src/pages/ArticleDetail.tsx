import { useParams, Link, Navigate } from 'react-router-dom';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import SmartImage from '../components/SmartImage';
import { Button } from '../components/Button';
import { useCMS } from '../lib/store';

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function ArticleDetail() {
  const { slug } = useParams();
  const { data } = useCMS();
  const published = data.newsletter.filter((a) => a.status === 'published');
  const article = published.find((a) => a.slug === slug);

  if (!article) return <Navigate to="/news" replace />;

  const related = published.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <Seo
        title={article.title}
        description={article.excerpt}
        path={`/news/${article.slug}`}
        image={article.image}
        type="article"
      />

      <article className="pt-32 md:pt-40">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <Reveal>
            <Link
              to="/news"
              className="text-[12px] uppercase tracking-widest text-stone underline-grow"
            >
              ← News &amp; Updates
            </Link>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 text-[11px] uppercase tracking-ultra bg-forest text-ivory">
                Newsletter
              </span>
              <span className="text-[11px] uppercase tracking-ultra text-gold">
                {article.category}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-6 text-4xl leading-[1.08] md:text-6xl">
              {article.title}
            </h1>
          </Reveal>

          {article.subtitle && (
            <Reveal delay={0.14}>
              <p className="mt-6 text-lg leading-relaxed text-stone md:text-xl">
                {article.subtitle}
              </p>
            </Reveal>
          )}

          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center gap-4 border-y border-charcoal/10 py-4 text-[11px] uppercase tracking-ultra text-stone">
              <span>Mary's Haven of Hope</span>
              <span>·</span>
              <span>{fmtDate(article.date)}</span>
              <span>·</span>
              <span>{article.readMinutes} min read</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-10 md:mt-14">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <SmartImage
              src={article.image}
              alt={article.imageAlt}
              wrapperClassName="aspect-[16/9] md:aspect-[21/9]"
              priority
            />
          </div>
        </Reveal>

        <div className="mx-auto max-w-2xl px-6 py-16 md:py-24">
          {article.isPlaceholder && (
            <Reveal>
              <p className="mb-10 border-l-2 border-gold pl-4 text-sm italic text-stone">
                Placeholder content — published to demonstrate the editorial
                experience until verified stories are ready.
              </p>
            </Reveal>
          )}

          <div className="space-y-8">
            {article.body.map((para, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <p className="text-lg leading-relaxed text-charcoal md:text-xl">
                  {para}
                </p>
              </Reveal>
            ))}
          </div>

          {article.pullQuote && (
            <Reveal>
              <blockquote className="my-14 border-l-2 border-gold pl-6 font-display text-2xl leading-snug text-forest md:text-3xl">
                “{article.pullQuote}”
              </blockquote>
            </Reveal>
          )}

          {article.takeaways && article.takeaways.length > 0 && (
            <Reveal>
              <div className="mt-14 rounded-xl border border-charcoal/10 bg-ivory-200 p-8">
                <p className="text-[11px] uppercase tracking-ultra text-forest">
                  Key Takeaways
                </p>
                <ul className="mt-6 space-y-4">
                  {article.takeaways.map((t) => (
                    <li key={t} className="flex gap-3 text-base leading-relaxed">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}

          {article.ctaLabel && article.ctaUrl && (
            <Reveal>
              <div className="mt-14 border-t border-charcoal/10 pt-10">
                <p className="font-display text-2xl">Stand with a child today.</p>
                <div className="mt-6">
                  <Button to={article.ctaUrl} variant="primary">
                    {article.ctaLabel}
                  </Button>
                </div>
              </div>
            </Reveal>
          )}
        </div>

        {related.length > 0 && (
          <section className="bg-ivory-200 py-20 md:py-28">
            <div className="mx-auto max-w-8xl px-6 md:px-10">
              <Reveal>
                <p className="text-[11px] uppercase tracking-ultra text-forest">
                  More from the Newsletter
                </p>
              </Reveal>
              <div className="mt-12 grid gap-10 md:grid-cols-2">
                {related.map((a, i) => (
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
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </>
  );
}