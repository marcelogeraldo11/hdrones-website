import { useEffect, useRef, useState } from 'react';

interface Props {
  target: number;
  duration?: number;
  separator?: string;
  className?: string;
}

export default function AnimatedCounter({
  target,
  duration = 2000,
  separator = '.',
  className = '',
}: Props) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    const startTime = performance.now();

    function easeOutCubic(t: number) {
      return 1 - Math.pow(1 - t, 3);
    }

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    }

    requestAnimationFrame(tick);
  }, [hasStarted, target, duration]);

  const formatted = count.toLocaleString('de-DE').replace(/\./g, separator);

  return (
    <span ref={ref} className={className}>
      {formatted}
    </span>
  );
}
