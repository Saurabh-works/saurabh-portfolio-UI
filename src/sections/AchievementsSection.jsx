import { motion } from 'framer-motion';
import { FiAward, FiCheckCircle } from 'react-icons/fi';
import SectionTitle from '../components/common/SectionTitle';
import { achievementItems } from '../data/siteContent';

function AchievementsSection() {
  return (
    <section className="section-block achievements-section" id="achievements">
      <SectionTitle eyebrow="Achievements" title="Recognition that supports both technical growth and delivery impact." description="A blend of product contribution, professional consistency, and continued learning." />
      <div className="achievement-grid">
        {achievementItems.map((item, index) => (
          <motion.a className="glass-panel achievement-card" href={item.link} key={item.title} target="_blank" rel="noreferrer" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true, amount: 0.3 }}>
            <span className="achievement-icon">{index === 0 ? <FiCheckCircle /> : <FiAward />}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

export default AchievementsSection;
