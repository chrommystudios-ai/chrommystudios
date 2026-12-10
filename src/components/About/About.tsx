import { siteContent } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import { Link } from '../../router';
import { TextReveal } from '../ui/text-reveal';
import './About.css';

export function About() {
  const { heading, headline, ctaLabel, ctaHref } = siteContent.about;
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`section about reveal${visible ? ' is-visible' : ''}`}
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="container about__inner">
        <div className="about__hero">
          <h2 className="section-heading" id="about-heading">
            {heading}
          </h2>

          <TextReveal
            as="p"
            className="about__headline"
            per="word"
            preset="fade-in-blur"
            speedReveal={1.2}
            trigger={visible}
          >
            {headline}
          </TextReveal>

          <Link className="about__cta" href={ctaHref}>
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
