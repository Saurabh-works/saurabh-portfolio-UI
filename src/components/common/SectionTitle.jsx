import { motion } from 'framer-motion';
import { fadeUp } from '../../utils/motion';

function SectionTitle({ eyebrow, title, description, align = 'left' }) {
  return (
    <motion.div className={`section-title ${align}`} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </motion.div>
  );
}

export default SectionTitle;
