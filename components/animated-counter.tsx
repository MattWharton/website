"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
}

export function AnimatedCounter({ value, prefix = "", suffix = "" }: AnimatedCounterProps): JSX.Element {
  const [displayValue, setDisplayValue] = useState(0);
  const startedRef = useRef(false);
  const containerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || startedRef.current) {
          return;
        }

        startedRef.current = true;
        const duration = 1200;
        const startTime = performance.now();

        const tick = (currentTime: number) => {
          const progress = Math.min((currentTime - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Number((value * eased).toFixed(value % 1 === 0 ? 0 : 1)));

          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={containerRef}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
