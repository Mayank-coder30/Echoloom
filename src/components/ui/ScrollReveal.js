"use client";
import { useRef, useEffect } from 'react';

export default function ScrollReveal({ children, direction = 'up', delay = 0, className = '' }) {
  const ref = useRef();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const handleScroll = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) {
        node.classList.add('reveal-in');
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  let base = 'opacity-0 translate-y-8 transition-all duration-700 ease-out';
  if (direction === 'left') base = 'opacity-0 -translate-x-8 transition-all duration-700 ease-out';
  if (direction === 'right') base = 'opacity-0 translate-x-8 transition-all duration-700 ease-out';
  if (direction === 'down') base = 'opacity-0 -translate-y-8 transition-all duration-700 ease-out';

  return (
    <div
      ref={ref}
      className={`${base} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
