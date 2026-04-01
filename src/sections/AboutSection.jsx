import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionTitle from '../components/common/SectionTitle';
import { aboutStats, personalInfo } from '../data/siteContent';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function AboutSection() {
  const statsRef = useRef([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    statsRef.current.forEach((element, index) => {
      if (!element) return;
      const targetValue = Number(element.dataset.value);
      gsap.fromTo(element, { innerText: 0 }, {
        innerText: targetValue,
        duration: 1.8,
        snap: { innerText: 1 },
        delay: index * 0.1,
        scrollTrigger: { trigger: element, start: 'top 90%' }
      });
    });
  }, [prefersReducedMotion]);

  return (
    <section className="section-block about-section" id="about">
      <SectionTitle eyebrow="About Me" title="Engineering polished products with a strong systems and delivery mindset." description="I enjoy building end-to-end experiences that look premium on the surface and remain stable, scalable, and maintainable underneath." />
      <div className="about-grid">
        <motion.article className="glass-panel story-panel" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}>
          <p>{personalInfo.summary}</p>
          <p>My focus is combining frontend craft with reliable backend architecture, cloud deployment, and a product-first mindset. I care about performance, developer experience, and shipping features that genuinely move business outcomes.</p>
        </motion.article>

        <div className="stats-grid">
          {aboutStats.map((item, index) => (
            <motion.article className="glass-panel stat-card" key={item.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true, amount: 0.3 }}>
              <strong ref={(element) => (statsRef.current[index] = element)} data-value={item.value}>{prefersReducedMotion ? item.value : 0}</strong>
              <span>{item.suffix}</span>
              <p>{item.label}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
