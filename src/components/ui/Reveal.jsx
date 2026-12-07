"use client";
import { LazyMotion, MotionConfig, m } from "motion/react";
const loadFeatures = () =>
  import("./motion-features").then((module) => module.default);

export default function Reveal({
  children,
  className = "",
  delay = 0,
  interactive = false,
}) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="never">
        <m.div
          className={className}
          initial={false}
          whileHover={interactive ? { y: -4 } : undefined}
          whileInView={{ y: [22, 0], opacity: [0.7, 1] }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </m.div>
      </MotionConfig>
    </LazyMotion>
  );
}
