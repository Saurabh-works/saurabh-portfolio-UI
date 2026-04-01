import { motion } from 'framer-motion';
import SectionTitle from '../components/common/SectionTitle';
import { educationItems } from '../data/siteContent';

function EducationSection() {
  return (
    <section className="section-block education-section" id="education">
      <SectionTitle eyebrow="Education" title="Strong academic foundation backed by consistent performance." description="The academic journey reflects discipline, technical grounding, and long-term growth." />
      <div className="education-grid">
        {educationItems.map((item, index) => (
          <motion.article className="glass-panel education-card" key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }} viewport={{ once: true, amount: 0.3 }}>
            <span>{item.duration}</span>
            <h3>{item.title}</h3>
            <p>{item.institution}</p>
            <strong>{item.score}</strong>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default EducationSection;
