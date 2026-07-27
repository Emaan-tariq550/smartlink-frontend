import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { formatNumber } from '../../utils/formatters';

/**
 * Live counter effect — animates from 0 (or previous value) to the target
 * whenever `value` changes, not just on first mount. Used across all
 * analytics stat cards for the "live counter" feel.
 */
const AnimatedCounter = ({ value = 0, duration = 1200, className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false });
  const [display, setDisplay] = useState(0);
  const prevValueRef = useRef(0);

  useEffect(() => {
    if (!isInView) return;

    const startValue = prevValueRef.current;
    const endValue = value;
    const steps = 40;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep += 1;
      const progress = currentStep / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + (endValue - startValue) * eased);
      setDisplay(current);

      if (currentStep >= steps) {
        setDisplay(endValue);
        prevValueRef.current = endValue;
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, isInView, duration]);

  return (
    <span ref={ref} className={className}>
      {formatNumber(display)}
    </span>
  );
};

export default AnimatedCounter;