import SmartImage from './SmartImage';
import SectionLabel from './SectionLabel';
import Reveal from './Reveal';

type Props = {
  label: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
};

export default function PageHero({ label, title, subtitle, image, imageAlt }: Props) {
  return (
    <section className="relative pt-32 md:pt-40">
      <div className="mx-auto max-w-8xl px-6 md:px-10">
        <Reveal>
          <SectionLabel>{label}</SectionLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-6 max-w-4xl text-5xl leading-[1.05] md:text-7xl">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-stone">
              {subtitle}
            </p>
          </Reveal>
        )}
      </div>
      <Reveal delay={0.2} className="mt-16 md:mt-24">
        <SmartImage
          src={image}
          alt={imageAlt}
          wrapperClassName="aspect-[16/9] md:aspect-[21/9]"
          className="scale-105"
          priority
        />
      </Reveal>
    </section>
  );
}