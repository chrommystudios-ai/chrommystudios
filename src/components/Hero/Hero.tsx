import { siteContent } from '../../data/content';
import { Link } from '../../router';
import BlurText from '../BlurText/BlurText';
import { LiquidBlob } from './LiquidBlob';
import './Hero.css';

export function Hero() {
  const { lines, fullHeading, sideCaption, pillPrompt, ctaLabel, ctaHref } = siteContent.hero;

  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="hero__blobs" aria-hidden="true">
        <LiquidBlob variant="top" />
        <LiquidBlob variant="right" />
        <LiquidBlob variant="lower" />
        <LiquidBlob variant="accent" />
      </div>

      <div className="container hero__stage">
        <div className="hero__headline-wrap">
          <h1 className="hero__title" id="hero-heading" aria-label={fullHeading}>
            <BlurText
              as="span"
              decorative
              text={lines[0]}
              effect="blur"
              animateBy="letters"
              direction="top"
              staggerFrom="start"
              trigger="load"
              delay={35}
              stepDuration={0.4}
              blur={12}
              distance={45}
              className="hero__line hero__line--1"
            />{' '}
            <BlurText
              as="span"
              decorative
              text={lines[1]}
              effect="blur"
              animateBy="letters"
              direction="top"
              staggerFrom="start"
              trigger="load"
              delay={40}
              stepDuration={0.42}
              blur={12}
              distance={45}
              className="hero__line hero__line--2"
            />{' '}
            <BlurText
              as="span"
              decorative
              text={lines[2]}
              effect="blur"
              animateBy="letters"
              direction="top"
              staggerFrom="start"
              trigger="load"
              delay={45}
              stepDuration={0.45}
              blur={12}
              distance={45}
              className="hero__line hero__line--3"
            />
          </h1>

          <p className="hero__side-caption">{sideCaption}</p>
        </div>

        <div className="hero__pill-bar">
          <span className="hero__pill-prompt">{pillPrompt}</span>
          <Link className="hero__pill-cta" href={ctaHref}>
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
