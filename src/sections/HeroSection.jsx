import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import { gsap } from 'gsap';
import MagneticButton from '../components/ui/MagneticButton';
import SocialLinks from '../components/common/SocialLinks';
import { personalInfo } from '../data/siteContent';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

function HeroSection() {
  const heroRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedRole(personalInfo.roles[roleIndex]);
      return undefined;
    }

    const currentRole = personalInfo.roles[roleIndex];
    const typingSpeed = isDeleting ? 45 : 85;
    const holdDelay = isDeleting ? 120 : 700;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const nextText = currentRole.slice(0, typedRole.length + 1);
        setTypedRole(nextText);

        if (nextText === currentRole) {
          setTimeout(() => setIsDeleting(true), holdDelay);
        }
      } else {
        const nextText = currentRole.slice(0, typedRole.length - 1);
        setTypedRole(nextText);

        if (nextText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((current) => (current + 1) % personalInfo.roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [typedRole, isDeleting, roleIndex, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-name-line', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.14, ease: 'power4.out' });
      gsap.fromTo('.hero-card, .hero-subcopy, .hero-cta-row', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, delay: 0.25 });
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section className="hero-section" id="home" ref={heroRef}>
      <div className="hero-content">
        <motion.div className="hero-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <div className="status-pill hero-card"><span className="status-dot" />Open to software engineering opportunities</div>
          <div className="hero-name">
            <span className="hero-name-line">Saurabh</span>
            <span className="hero-name-line">Shinde</span>
          </div>
          <div className="hero-rotator hero-subcopy">
            <strong className="typed-role">
              {typedRole}
              <span className="typed-caret" />
            </strong>
          </div>
          <p className="hero-description hero-subcopy">I design and develop modern web experiences that combine clean visuals, strong backend logic, cloud-ready thinking, and practical business value.</p>
          <div className="hero-cta-row">
            <MagneticButton href="/#projects">View Projects <FiArrowRight /></MagneticButton>
            <MagneticButton href={personalInfo.resumePath} download variant="secondary">Download Resume <FiDownload /></MagneticButton>
            <MagneticButton href={`mailto:${personalInfo.email}`} variant="secondary">Contact Me</MagneticButton>
          </div>
          <SocialLinks links={personalInfo.socialLinks} compact showLabels={false} />
        </motion.div>

        <div className="hero-visual">
          <div className="hero-panel hero-card">
            <div className="hero-panel-intro">
              <span className="eyebrow">Profile Snapshot</span>
              <h3>Design-led development with a product mindset.</h3>
              <p>I enjoy turning ideas into polished websites and web apps that feel clean for users, clear for recruiters, and useful for real businesses.</p>
            </div>
            <div className="hero-panel-list">
              <div className="hero-panel-item">
                <small>What I do</small>
                <strong>Web products from UI to backend</strong>
              </div>
              <div className="hero-panel-item">
                <small>How I work</small>
                <strong>Clean design, scalable code, smooth UX</strong>
              </div>
              <div className="hero-panel-item">
                <small>Who I help</small>
                <strong>Clients, startups, teams, and growing products</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
