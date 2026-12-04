import { AnimatePresence, motion, MotionConfig, type Transition, type Variants } from 'motion/react';
import type React from 'react';

export type TextRevealPreset = 'blur' | 'fade-in-blur' | 'scale' | 'fade' | 'slide';
export type TextRevealPer = 'word' | 'char' | 'line';

export type TextRevealProps = {
  children: string;
  per?: TextRevealPer;
  as?: keyof React.JSX.IntrinsicElements;
  variants?: { container?: Variants; item?: Variants };
  className?: string;
  id?: string;
  preset?: TextRevealPreset;
  delay?: number;
  speedReveal?: number;
  speedSegment?: number;
  trigger?: boolean;
  onAnimationComplete?: () => void;
  onAnimationStart?: () => void;
  segmentWrapperClassName?: string;
  containerTransition?: Transition;
  segmentTransition?: Transition;
  style?: React.CSSProperties;
};

const defaultStaggerTimes: Record<TextRevealPer, number> = {
  char: 0.03,
  line: 0.1,
  word: 0.05,
};

const defaultContainerVariants: Variants = {
  exit: {
    transition: { staggerChildren: 0.05, staggerDirection: -1 },
  },
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const defaultItemVariants: Variants = {
  exit: { opacity: 0 },
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const presetVariants: Record<TextRevealPreset, { container: Variants; item: Variants }> = {
  blur: {
    container: defaultContainerVariants,
    item: {
      exit: { filter: 'blur(12px)', opacity: 0 },
      hidden: { filter: 'blur(12px)', opacity: 0 },
      visible: { filter: 'blur(0px)', opacity: 1 },
    },
  },
  fade: {
    container: defaultContainerVariants,
    item: {
      exit: { opacity: 0 },
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
  },
  'fade-in-blur': {
    container: defaultContainerVariants,
    item: {
      exit: { filter: 'blur(12px)', opacity: 0, y: 20 },
      hidden: { filter: 'blur(12px)', opacity: 0, y: 20 },
      visible: { filter: 'blur(0px)', opacity: 1, y: 0 },
    },
  },
  scale: {
    container: defaultContainerVariants,
    item: {
      exit: { opacity: 0, scale: 0 },
      hidden: { opacity: 0, scale: 0 },
      visible: { opacity: 1, scale: 1 },
    },
  },
  slide: {
    container: defaultContainerVariants,
    item: {
      exit: { opacity: 0, y: 20 },
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 },
    },
  },
};

const SR_ONLY_STYLE: React.CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

const INLINE_PRE_STYLE: React.CSSProperties = {
  display: 'inline-block',
  whiteSpace: 'pre',
};

const BLOCK_STYLE: React.CSSProperties = {
  display: 'block',
};

function splitText(text: string, per: TextRevealPer) {
  if (per === 'line') return text.split('\n');
  return text.split(/(\s+)/);
}

function SegmentItem({
  segment,
  variants,
  per,
  wrapperClassName,
}: {
  segment: string;
  variants: Variants;
  per: TextRevealPer;
  wrapperClassName?: string;
}) {
  const content =
    per === 'line' ? (
      <motion.span style={BLOCK_STYLE} variants={variants}>
        {segment}
      </motion.span>
    ) : per === 'word' ? (
      <motion.span aria-hidden="true" style={INLINE_PRE_STYLE} variants={variants}>
        {segment}
      </motion.span>
    ) : (
      <motion.span style={INLINE_PRE_STYLE}>
        {segment.split('').map((char, i) => (
          <motion.span aria-hidden="true" style={INLINE_PRE_STYLE} key={i} variants={variants}>
            {char}
          </motion.span>
        ))}
      </motion.span>
    );

  if (!wrapperClassName) return content;
  return (
    <span className={wrapperClassName} style={per === 'line' ? BLOCK_STYLE : { display: 'inline-block' }}>
      {content}
    </span>
  );
}

export function TextReveal({
  children,
  per = 'word',
  as = 'p',
  variants,
  className,
  id,
  preset = 'fade',
  delay = 0,
  speedReveal = 1,
  speedSegment = 1,
  trigger = true,
  onAnimationComplete,
  onAnimationStart,
  segmentWrapperClassName,
  containerTransition,
  segmentTransition,
  style,
}: TextRevealProps) {
  const segments = splitText(children, per);
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  const base = preset ? presetVariants[preset] : { container: defaultContainerVariants, item: defaultItemVariants };
  const stagger = defaultStaggerTimes[per] / speedReveal;
  const baseDuration = 0.3 / speedSegment;

  const containerVars: Variants = {
    ...base.container,
    visible: {
      ...base.container.visible,
      transition: {
        delayChildren: delay,
        staggerChildren: stagger,
        ...containerTransition,
      },
    },
  };

  const itemVars: Variants = {
    ...base.item,
    visible: {
      ...(base.item.visible as object),
      transition: { duration: baseDuration, ...segmentTransition },
    },
  };

  const computedVariants = variants
    ? {
        container: { ...containerVars, ...variants.container },
        item: { ...itemVars, ...variants.item },
      }
    : { container: containerVars, item: itemVars };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="popLayout">
        {trigger && (
          <MotionTag
            id={id}
            animate="visible"
            className={className}
            exit="exit"
            initial="hidden"
            onAnimationComplete={onAnimationComplete}
            onAnimationStart={onAnimationStart}
            style={style}
            variants={computedVariants.container}
          >
            {per !== 'line' ? <span style={SR_ONLY_STYLE}>{children}</span> : null}
            {segments.map((segment, index) => (
              <SegmentItem
                key={`${per}-${index}-${segment}`}
                per={per}
                segment={segment}
                variants={computedVariants.item}
                wrapperClassName={segmentWrapperClassName}
              />
            ))}
          </MotionTag>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default TextReveal;
