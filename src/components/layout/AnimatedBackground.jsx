import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

function AnimatedBackground() {
  const backgroundRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !backgroundRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.to('.ambient-blob', {
        yPercent: -18,
        xPercent: 10,
        rotation: 10,
        duration: 12,
        ease: 'sine.inOut',
        stagger: 1.2,
        repeat: -1,
        yoyo: true
      });
    }, backgroundRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div className="animated-background" ref={backgroundRef} aria-hidden="true">
      <div className="grid-overlay" />
      <div className="ambient-blob blob-one" />
      <div className="ambient-blob blob-two" />
      <div className="ambient-blob blob-three" />
      <div className="spotlight spotlight-left" />
      <div className="spotlight spotlight-right" />
    </div>
  );
}

export default AnimatedBackground;
