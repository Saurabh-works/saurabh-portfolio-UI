import { motion } from 'framer-motion';
import { FiCode, FiDatabase, FiLayers, FiServer, FiTool } from 'react-icons/fi';
import SectionTitle from '../components/common/SectionTitle';
import { skillGroups } from '../data/siteContent';

const icons = {
  frontend: <FiLayers />,
  backend: <FiServer />,
  database: <FiDatabase />,
  cloud: <FiCode />,
  tools: <FiTool />,
  academic: <FiCode />
};

function SkillsSection() {
  return (
    <section className="section-block skills-section" id="skills">
      <SectionTitle eyebrow="Skills" title="A balanced toolkit across frontend craft, backend systems, and cloud delivery." description="The stack is broad, but the focus stays practical: build what scales, maintain what matters, and ship with confidence." />
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.article className="glass-panel skill-card" key={group.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true, amount: 0.3 }}>
            <div className="skill-card-header"><span>{icons[group.icon]}</span><h3>{group.title}</h3></div>
            <div className="tech-pills">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
