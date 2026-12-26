import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Seo from '../components/Seo';
import SmartImage from '../components/SmartImage';
import Reveal from '../components/Reveal';
import SectionLabel from '../components/SectionLabel';
import { Button } from '../components/Button';
import CountUp from '../components/CountUp';
import { APPROACH, FOCUS_AREAS, PROJECTS } from '../lib/data';
import { useCMS } from '../lib/store';
import { stagger, fadeUp, clipReveal } from '../lib/motion';

export default function Home() {
  const { data } = useCMS();

  return (
    <>
      <Seo
        title="Every Child Deserves a Home, Love and a Future"
        description="Mary's Haven of Hope International Foundation — a humanitarian foundation in Ado-Ekiti, Nigeria, protecting children and empowering families with love, dignity, education and hope."
        path="/"
        image="/assets/logo-seal.png"
      />

      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden bg-forest text-ivory">
        <div className="absolute inset-0">
          <SmartImage
            src="/assets/students-wide.jpg"
            alt="Schoolchildren from the foundation’s education programme holding learning materials"
            wrapperClassName="h-full w-full"
            className="scale-[1.03] opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-900/70 via-forest/55 to-forest-900/95" />
        </div>

        <div className="relative mx-auto flex min-h-screen max-w-8xl flex-col justify-between px-6 pt-36 pb-10 md:px-10 md:pt-44 md:pb-14">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex items-center justify-between text-[11px] uppercase tracking-ultra text-ivory/70"
          >
            <motion.span variants={fadeUp}>Ado-Ekiti · Ekiti State · Nigeria</motion.span>
            <motion.span variants={fadeUp} className="hidden md:inline">
              Love · Protect · Empower
            </motion.span>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="max-w-6xl"
          >
            <motion.p
              variants={fadeUp}
              className="text-[11px] uppercase tracking-ultra text-gold"
            >
              Mary's Haven of Hope · International Foundation
            </motion.p>

            <h1 className="mt-6 text-[clamp(2.75rem,8.5vw,7.5rem)] leading-[0.95] tracking-[-0.02em]">
              <span className="block overflow-hidden">
                <motion.span variants={clipReveal} className="inline-block">
                  Every Child
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span variants={clipReveal} className="inline-block">
                  Deserves a{' '}
                  <em className="font-display italic text-gold">Future.</em>
                </motion.span>
              </span>
            </h1>

            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg"
            >
              We believe every child deserves more than survival — the
              opportunity to learn, grow, dream and experience a future filled
              with possibilities.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
              <Button to="/about" variant="light">
                Discover Our Mission
              </Button>
              <Button to="/volunteer" variant="ghost">
                Become a Volunteer
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-12 flex items-center justify-between border-t border-ivory/15 pt-6 text-[11px] uppercase tracking-ultra text-ivory/60"
          >
            <span className="flex items-center gap-3">
              <span className="inline-block h-px w-10 bg-gold/70" />
              Scroll to explore
            </span>
            <span className="hidden md:inline">No child should be forgotten.</span>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <section className="bg-gold text-forest">
        <div className="mx-auto flex max-w-8xl flex-wrap items-center justify-between gap-6 px-6 py-5 text-[11px] uppercase tracking-ultra md:px-10">
          <span>Love</span>
          <span className="opacity-60">·</span>
          <span>Protection</span>
          <span className="opacity-60">·</span>
          <span>Education</span>
          <span className="opacity-60">·</span>
          <span>Dignity</span>
          <span className="opacity-60">·</span>
          <span>Hope</span>
          <span className="opacity-60">·</span>
          <span>Future</span>
        </div>
      </section>

      {/* OUR BELIEF */}
      <section className="bg-ivory py-28 md:py-40">
        <div className="mx-auto grid max-w-8xl gap-16 px-6 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            <Reveal>
              <SectionLabel>Our Belief</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-8 text-4xl leading-[1.05] md:text-6xl">
                No child
                <br />
                should be
                <br />
                <em className="italic text-forest/70">forgotten.</em>
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal delay={0.12}>
              <p className="text-lg leading-relaxed text-charcoal md:text-xl">
                We believe that every child deserves more than survival. Every
                child deserves an opportunity to learn, grow, dream and become
                someone who can positively impact society.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 text-base leading-relaxed text-stone">
                Our commitment is to extend compassion to vulnerable children,
                provide meaningful support to disadvantaged families and create
                opportunities that can transform lives. Through love, education,
                protection, healthcare and empowerment, we aspire to build a
                lasting legacy of hope — one child and one family at a time.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OUR PURPOSE */}
      <section className="bg-forest py-28 text-ivory md:py-40">
        <div className="mx-auto max-w-8xl px-6 md:px-10">
          <Reveal>
            <SectionLabel tone="light">Our Purpose</SectionLabel>
          </Reveal>
          <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-24">
            <Reveal delay={0.08}>
              <p className="text-[11px] uppercase tracking-ultra text-gold">
                Mission
              </p>
              <p className="mt-6 font-display text-2xl leading-snug md:text-3xl">
                To provide a safe, loving and supportive environment for
                vulnerable children — ensuring every child has access to
                shelter, education, healthcare, emotional support and
                opportunities to reach their full potential.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="text-[11px] uppercase tracking-ultra text-gold">
                Vision
              </p>
              <p className="mt-6 font-display text-2xl leading-snug md:text-3xl">
                A society where no child is abandoned, neglected, forgotten or
                deprived of the opportunity to experience love, dignity,
                education and a promising future.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* IMPACT COUNTERS */}
      <section className="bg-forest-900 py-24 text-ivory md:py-32">
        <div className="mx-auto max-w-8xl px-6 md:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Reveal>
                <SectionLabel tone="light">Our Impact</SectionLabel>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-8 max-w-2xl text-4xl leading-tight md:text-6xl">
                  Change measured in lives.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.16}>
              <p className="max-w-sm text-sm leading-relaxed text-ivory/60">
                Figures reflect the foundation's ongoing reach across Ekiti
                State and surrounding communities. Updated as our programmes
                grow.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-px bg-ivory/10 md:grid-cols-4">
            {data.impact.map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={i * 0.06}
                className="bg-forest-900 p-8 md:p-10"
              >
                <p className="font-display text-5xl leading-none text-gold md:text-6xl">
                  <CountUp
                    value={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                  />
                </p>
                <p className="mt-5 text-[11px] uppercase tracking-ultra text-ivory/60">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AREAS OF IMPACT */}
      <section className="bg-ivory py-28 md:py-40">
        <div className="mx-auto max-w-8xl px-6 md:px-10">
          <Reveal>
            <SectionLabel>Areas of Impact</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-8 max-w-3xl text-4xl leading-tight md:text-6xl">
              Where our work creates{' '}
              <em className="italic text-forest/70">change.</em>
            </h2>
          </Reveal>

          <div className="mt-20 grid gap-px bg-charcoal/10 md:grid-cols-2 lg:grid-cols-3">
            {FOCUS_AREAS.map((area, i) => (
              <Reveal
                key={area.number}
                delay={i * 0.05}
                className="group bg-ivory p-10 transition-colors duration-500 hover:bg-forest hover:text-ivory md:p-12"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-2xl text-gold">
                    {area.number}
                  </span>
                  <span className="text-[11px] uppercase tracking-ultra opacity-60">
                    Focus
                  </span>
                </div>
                <h3 className="mt-8 text-2xl leading-tight">{area.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-stone transition-colors group-hover:text-ivory/70">
                  {area.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="bg-ivory-200 py-28 md:py-40">
        <div className="mx-auto max-w-8xl px-6 md:px-10">
          <Reveal>
            <SectionLabel>Our Approach</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-8 max-w-3xl text-4xl leading-tight md:text-6xl">
              A sequence of care.
            </h2>
          </Reveal>

          <ol className="mt-20 divide-y divide-charcoal/10 border-y border-charcoal/10">
            {APPROACH.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.05} as="li">
                <div className="group grid grid-cols-12 items-baseline gap-6 py-8 transition-colors duration-500 md:py-10">
                  <span className="col-span-2 font-display text-2xl text-gold md:text-3xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="col-span-4 text-2xl transition-transform duration-500 group-hover:translate-x-2 md:col-span-3 md:text-3xl">
                    {step.title}
                  </h3>
                  <p className="col-span-6 text-sm leading-relaxed text-stone md:col-span-7 md:text-base">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* PROJECTS PREVIEW */}
      <section className="bg-ivory py-28 md:py-40">
        <div className="mx-auto max-w-8xl px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal>
                <SectionLabel>Our Projects</SectionLabel>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-8 max-w-2xl text-4xl leading-tight md:text-6xl">
                  Programmes designed for{' '}
                  <em className="italic text-forest/70">real outcomes.</em>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.16}>
              <Link
                to="/projects"
                className="text-[13px] uppercase tracking-widest underline-grow"
              >
                View all projects
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {PROJECTS.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <Link to={`/projects/${p.slug}`} className="group block">
                  <div className="relative overflow-hidden">
                    <SmartImage
                      src={p.image}
                      alt={p.imageAlt}
                      wrapperClassName="aspect-[4/5]"
                      className="transition-transform duration-700 ease-lux group-hover:scale-105"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex translate-y-3 items-center justify-between opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="rounded-full bg-ivory px-4 py-1.5 text-[10px] uppercase tracking-ultra text-forest">
                        View project
                      </span>
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-ivory text-forest">
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                  <p className="mt-6 text-[11px] uppercase tracking-ultra text-gold">
                    {p.category} · {p.status}
                  </p>
                  <h3 className="mt-3 text-2xl leading-tight underline-grow">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone">
                    {p.excerpt}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative overflow-hidden bg-forest py-28 text-ivory md:py-40">
        <div className="absolute inset-0 opacity-15">
          <SmartImage
            src="/assets/girls-child-group.jpg"
            alt=""
            wrapperClassName="h-full w-full"
          />
        </div>
        <div className="relative mx-auto max-w-8xl px-6 md:px-10">
          <Reveal>
            <h2 className="max-w-4xl text-4xl leading-[1.05] md:text-7xl">
              Every Child Deserves a Future.
              <br />
              <em className="italic text-gold">Help Us Make It Possible.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-12 flex flex-wrap gap-4">
              <Button to="/volunteer" variant="light">
                Become a Volunteer
              </Button>
              <Button
                href="mailto:hello@maryshavenofhope.org"
                variant="ghost"
              >
                Contact the Foundation
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}