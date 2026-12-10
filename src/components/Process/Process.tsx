import { m, MotionConfig } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { siteContent, type ProcessStep } from '../../data/content';
import './Process.css';

interface ProcessProps {
  heading?: string;
  intro?: string;
  steps?: readonly ProcessStep[];
  embedded?: boolean;
}

export function Process({
  heading = siteContent.process.heading,
  intro = siteContent.process.intro,
  steps = siteContent.process.steps,
  embedded = false,
}: ProcessProps) {
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [activeSteps, setActiveSteps] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const nodes = itemRefs.current.filter((el): el is HTMLLIElement => el !== null);
    if (nodes.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number((entry.target as HTMLElement).dataset.stepIndex);
          if (!Number.isNaN(idx)) {
            setActiveSteps((prev) => {
              const nextActive = entry.isIntersecting;
              if (prev[idx] === nextActive) return prev;
              return { ...prev, [idx]: nextActive };
            });
          }
        });
      },
      { rootMargin: '-18% 0px -18% 0px', threshold: 0.25 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [steps]);

  const content = (
    <>
      <div className="process__header">
        <h2 className="section-heading" id="process-heading">
          {heading}
        </h2>
        <p className="process__intro">{intro}</p>
      </div>

      <MotionConfig reducedMotion="user">
        <div className="process__timeline-wrap">
          <div className="process__line-track" aria-hidden="true" />
          <m.div
            className="process__line-fill process__line-fill--desktop"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
          <m.div
            className="process__line-fill process__line-fill--mobile"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
          <ol className="process__steps">
            {steps.map((step, index) => {
              const isActive = Boolean(activeSteps[index]);
              return (
                <m.li
                  key={step.number}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  data-step-index={index}
                  data-active={isActive ? 'true' : 'false'}
                  className={`process-step${isActive ? ' is-active' : ''}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="process-step__marker">
                    <span className="process-step__dot" aria-hidden="true" />
                  </div>

                  <div className="process-step__content">
                    <span className="process-step__number">{step.number}</span>
                    <h3 className="process-step__title">{step.title}</h3>
                    <p className="process-step__desc">{step.description}</p>
                  </div>
                </m.li>
              );
            })}
          </ol>
        </div>
      </MotionConfig>
    </>
  );

  if (embedded) {
    return (
      <div className="process process--embedded" id="process" aria-labelledby="process-heading">
        {content}
      </div>
    );
  }

  return (
    <section className="section process" id="process" aria-labelledby="process-heading">
      <div className="container">{content}</div>
    </section>
  );
}
