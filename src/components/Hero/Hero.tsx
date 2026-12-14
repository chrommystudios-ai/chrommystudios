import { m, MotionConfig } from 'motion/react';
import { useMemo } from 'react';
import { siteContent } from '../../data/content';
import { getRouteRevealDelay, navigate } from '../../lib/router';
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
    demoLabel,
    demoWhatsappMessage,
  } = siteContent.hero;
  const demoHref = `https://wa.me/${siteContent.webPricing.whatsappNumber}?text=${encodeURIComponent(demoWhatsappMessage)}`;
  const delayOffset = useMemo(() => getRouteRevealDelay(), []);
  const lineInitial = delayOffset > 0 ? { opacity: 0, y: 24 } : { y: 14 };
  const lineAnimate = delayOffset > 0 ? { opacity: 1, y: 0 } : { y: 0 };
  const subInitial = delayOffset > 0 ? { opacity: 0, y: 18 } : { y: 12 };
  const subAnimate = delayOffset > 0 ? { opacity: 1, y: 0 } : { y: 0 };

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
                initial={lineInitial}
                animate={lineAnimate}
                transition={{ duration: 0.48, delay: delayOffset, ease: EASE }}
              >
                {line1}
              </m.span>

              <m.span
                className="hero__line"
                initial={lineInitial}
                animate={lineAnimate}
                transition={{ duration: 0.48, delay: delayOffset + 0.06, ease: EASE }}
              >
                {line2}
              </m.span>

              <m.span
                className="hero__line hero__line--final"
                initial={lineInitial}
                animate={lineAnimate}
                transition={{ duration: 0.48, delay: delayOffset + 0.12, ease: EASE }}
              >
                <span className="hero__highlight-wrap">
                  <m.span
                    className="hero__highlight-bg"
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.42, delay: delayOffset + 0.18, ease: EASE }}
                  />
                  <span className="hero__highlight-text">{highlightWord}</span>
                </span>
                <span className="hero__line-end">{line3End}</span>
              </m.span>
            </h1>

            <m.p
              className="hero__sub"
              initial={subInitial}
              animate={subAnimate}
              transition={{ duration: 0.48, delay: delayOffset + 0.18, ease: EASE }}
            >
              {sideCaption}
            </m.p>

            <m.div
              className="hero__actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: delayOffset + 0.32, ease: EASE }}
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
                className="hero__cta-demo"
                href={demoHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{demoLabel}</span>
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
            </m.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
