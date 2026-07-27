import React, { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';

/**
 * Lightweight lazy-loading image wrapper: uses native `loading="lazy"` plus
 * an IntersectionObserver-driven fade-in and a low-opacity placeholder so
 * images don't pop in abruptly. No external deps.
 */
const LazyImage = ({ src, alt, className = '', wrapperClassName = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '100px' }
    );
    if (imgRef.current) observer.observe(imgRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={imgRef} className={clsx('overflow-hidden bg-slate-100 dark:bg-slate-800', wrapperClassName)}>
      {isVisible && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          className={clsx('transition-opacity duration-500', isLoaded ? 'opacity-100' : 'opacity-0', className)}
        />
      )}
    </div>
  );
};

export default LazyImage;