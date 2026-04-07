import { useEffect, useRef, useState } from 'react';
import useInView from '../hooks/useInView';

function defaultFormatter(value) {
  return Math.round(value).toString();
}

function AnimatedNumber({
  value,
  duration = 900,
  formatter = defaultFormatter,
  className = '',
}) {
  const [ref, isInView] = useInView({ threshold: 0.35 });
  const [displayValue, setDisplayValue] = useState(0);
  const previousValueRef = useRef(0);

  useEffect(() => {
    if (!isInView) {
      return undefined;
    }

    const startValue = previousValueRef.current;
    const endValue = value;

    if (startValue === endValue) {
      setDisplayValue(endValue);
      return undefined;
    }

    let frameId = 0;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;
      const nextValue = startValue + (endValue - startValue) * easedProgress;

      setDisplayValue(nextValue);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      } else {
        previousValueRef.current = endValue;
      }
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [duration, isInView, value]);

  return (
    <span ref={ref} className={className}>
      {formatter(displayValue)}
    </span>
  );
}

export default AnimatedNumber;
