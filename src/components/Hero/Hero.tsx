import { m, MotionConfig } from 'motion/react';
import { siteContent } from '../../data/content';
import { navigate } from '../../lib/router';
import { Antigravity } from './Antigravity';
import './Hero.css';

const HERO_PARTICLE_COLORS = ['#FF7A0F', '#F26100', '#0B0B0B'];
const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const {
    line1,
    line2,
    highlightWord,
    line3End,
    sideCaption,
    ctaLabel,
    ctaHref,
    secondaryLabel,
    secondaryHref,
    sideLabel,
  } = siteContent.hero;

  return (
    <MotionConfig reducedMotion="user">
      <section className="hero" id="home" aria-labelledby="hero-heading">
        <div className="hero__bg" aria-hidden="true">
          <Antigravity
            colors={HERO_PARTICLE_COLORS}
            colorMode="conic"
            count={5000}
            magnetRadius={9}
            ringRadius={4.5}
            particleSize={0.9}
            ambient={0.22}
            opacity={0.78}
            lightMode={true}
            autoAnimate={false}
            onlyOnMouseMove={true}
            colorSpeed={0.22}
            waveSpeed={1.45}
            pulseSpeed={5.3}
            lerpSpeed={0.12}
          />
        </div>

        <div className="container hero__grid">
          <div className="hero__copy">
            <h1 className="hero__title" id="hero-heading">
              <span className="hero__sr-brand">{siteContent.companyName}: </span>

              <m.span
                className="hero__line"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                {line1}
              </m.span>

              <m.span
                className="hero__line hero__line--with-doodle"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              >
                <span>{line2}</span>
                <svg
                  className="hero__spark-lines"
                  viewBox="0 0 44 40"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M6 20 L15 4" />
                  <path d="M16 25 L34 11" />
                  <path d="M19 34 L39 27" />
                </svg>
              </m.span>

              <m.span
                className="hero__line hero__line--final"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
              >
                <span className="hero__highlight-wrap">
                  <m.span
                    className="hero__highlight-bg"
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.4, delay: 0.24, ease: EASE }}
                  />
                  <span className="hero__highlight-text">{highlightWord}</span>
                </span>
                <span className="hero__line-end">{line3End}</span>
              </m.span>
            </h1>

            <m.p
              className="hero__sub"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
            >
              {sideCaption}
            </m.p>

            <m.div
              className="hero__actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: EASE }}
            >
              <a
                className="hero__cta-primary"
                href={ctaHref}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(ctaHref);
                }}
              >
                <span>{ctaLabel}</span>
                <svg
                  className="hero__cta-arrow"
                  viewBox="0 0 18 18"
                  width="16"
                  height="16"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M4.5 13.5 L13.5 4.5 M6.5 4.5 H13.5 V11.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              <a
                className="hero__cta-secondary"
                href={secondaryHref}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(secondaryHref);
                }}
              >
                {secondaryLabel}
              </a>
            </m.div>
          </div>
        </div>

        <aside className="hero__side-label" aria-hidden="true">
          <span className="hero__side-line" />
          <span className="hero__side-text">{sideLabel}</span>
          <svg className="hero__side-sparkle" viewBox="0 0 24 24" width="16" height="16" focusable="false">
            <path d="M12 1 Q13.5 10.5 23 12 Q13.5 13.5 12 23 Q10.5 13.5 1 12 Q10.5 10.5 12 1 Z" />
          </svg>
        </aside>
      </section>
    </MotionConfig>
  );
}
