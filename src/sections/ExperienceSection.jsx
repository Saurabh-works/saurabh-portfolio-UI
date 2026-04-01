import { motion } from 'framer-motion';
import SectionTitle from '../components/common/SectionTitle';
import { experienceItems } from '../data/siteContent';

function ExperienceSection() {
  return (
    <section className="section-block experience-section" id="experience">
      <SectionTitle eyebrow="Experience" title="Hands-on product delivery across SaaS, frontend optimization, APIs, and cloud deployment." description="Experience shaped around outcomes, reliability, and shipping features that users actually depend on." />
      <div className="timeline">
        {experienceItems.map((item, index) => (
          <motion.article className="timeline-card glass-panel" key={item.company} initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }}>
            <div className="timeline-meta"><span>{item.duration}</span><span>{item.location}</span></div>
            <h3>{item.role}</h3>
            <h4>{item.company}</h4>
            <ul className="detail-list">{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;
