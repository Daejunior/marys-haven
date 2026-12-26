import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import SectionLabel from '../components/SectionLabel';
import PageHero from '../components/PageHero';
import { CORE_VALUES, OBJECTIVES } from '../lib/data';

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="The story, mission, vision, core values and objectives of Mary's Haven of Hope International Foundation."
        path="/about"
        image="/assets/logo-seal.png"
      />

      <PageHero
        label="About Us"
        title="A foundation built on dignity, love and hope."
        subtitle="Mary's Haven of Hope International Foundation is a humanitarian foundation based in Ado-Ekiti, Ekiti State, Nigeria, committed to protecting vulnerable children and empowering families."
        image="/assets/community-gathering.jpg"
        imageAlt="Families and community members at a foundation support gathering"
      />

      {/* FOUNDING DECLARATION */}
      <section className="bg-forest py-28 text-ivory md:py-40">
        <div className="mx-auto max-w-8xl px-6 md:px-10">
          <Reveal>
            <SectionLabel tone="light">Founding Declaration</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-16 max-w-4xl space-y-8 font-display text-2xl leading-snug md:text-3xl">
              <p>
                Mary's Haven of Hope International Foundation is established
                with the vision of creating a world where every child has an
                opportunity to experience love, safety, dignity and hope.
              </p>
              <p>
                We believe that every child deserves more than survival. Every
                child deserves an opportunity to learn, grow, dream and become
                someone who can positively impact society.
              </p>
              <p>
                Our commitment is to extend compassion to vulnerable children,
                provide meaningful support to disadvantaged families and create
                opportunities that can transform lives.
              </p>
              <p>
                Through love, education, protection, healthcare and
                empowerment, we aspire to build a lasting legacy of hope — one
                child and one family at a time.
              </p>
              <p className="text-gold">
                Our promise: No child should be forgotten. Every child deserves
                a future.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="bg-ivory py-28 md:py-40">
        <div className="mx-auto grid max-w-8xl gap-16 px-6 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            <Reveal>
              <SectionLabel>Our Story</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-8 text-4xl leading-tight md:text-5xl">
                Built to last.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal delay={0.12}>
              <p className="text-lg leading-relaxed text-charcoal md:text-xl">
                [ This section is reserved for the foundation's story — its
                origins, its founders and the journey that led to its creation
                in Ado-Ekiti. Placeholder content will be replaced once
                verified information is provided. ]
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 text-base leading-relaxed text-stone">
                [ Additional story content placeholder. ]
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-ivory-200 py-28 md:py-40">
        <div className="mx-auto max-w-8xl px-6 md:px-10">
          <Reveal>
            <SectionLabel>Mission &amp; Vision</SectionLabel>
          </Reveal>
          <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-24">
            <Reveal delay={0.08}>
              <p className="text-[11px] uppercase tracking-ultra text-forest">
                Mission
              </p>
              <p className="mt-6 font-display text-2xl leading-snug md:text-3xl">
                To provide a safe, loving and supportive environment for
                vulnerable children, ensuring that every child has access to
                shelter, education, healthcare, emotional support and
                opportunities to reach their full potential.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="text-[11px] uppercase tracking-ultra text-forest">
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

      {/* CORE VALUES */}
      <section className="bg-ivory py-28 md:py-40">
        <div className="mx-auto max-w-8xl px-6 md:px-10">
          <Reveal>
            <SectionLabel>Core Values</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-8 max-w-3xl text-4xl leading-tight md:text-6xl">
              The principles we hold.
            </h2>
          </Reveal>

          <ol className="mt-20 grid gap-px bg-charcoal/10 md:grid-cols-2">
            {CORE_VALUES.map((value, i) => (
              <Reveal
                key={value}
                delay={i * 0.05}
                as="li"
                className="bg-ivory p-10 md:p-12"
              >
                <span className="font-display text-2xl text-gold">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="mt-6 text-2xl leading-tight">{value}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section className="bg-forest py-28 text-ivory md:py-40">
        <div className="mx-auto max-w-8xl px-6 md:px-10">
          <Reveal>
            <SectionLabel tone="light">Our Objectives</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-8 max-w-3xl text-4xl leading-tight md:text-6xl">
              What we set out to do.
            </h2>
          </Reveal>

          <ul className="mt-20 divide-y divide-ivory/10 border-y border-ivory/10">
            {OBJECTIVES.map((obj, i) => (
              <Reveal key={obj} delay={i * 0.04} as="li">
                <div className="grid grid-cols-12 gap-6 py-6 md:py-8">
                  <span className="col-span-2 font-display text-xl text-gold md:text-2xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="col-span-10 text-lg leading-relaxed md:text-xl">
                    {obj}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* CHILD PROTECTION */}
      <section className="bg-ivory py-28 md:py-40">
        <div className="mx-auto max-w-8xl px-6 md:px-10">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-5">
              <Reveal>
                <SectionLabel>Child Protection</SectionLabel>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-8 text-4xl leading-tight md:text-5xl">
                  Safeguarding is our first obligation.
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <Reveal delay={0.12}>
                <p className="text-lg leading-relaxed text-charcoal">
                  Every child entrusted to our care has the right to be safe,
                  respected and heard. We are committed to rigorous screening
                  of volunteers and staff, transparent reporting channels and a
                  zero-tolerance approach to abuse in any form.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 text-base leading-relaxed text-stone">
                  Our full Child Safeguarding Policy will be published here
                  once finalised and approved by the foundation's governance.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}