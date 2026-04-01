import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { pageTransition } from '../utils/motion';

function NotFoundPage() {
  return (
    <motion.div className="not-found-shell" {...pageTransition}>
      <div className="glass-panel not-found-card">
        <span className="eyebrow">404</span>
        <h1>That page drifted out of the interface.</h1>
        <p>The route you requested does not exist. Head back to the main experience or browse the project archive.</p>
        <div className="project-actions">
          <Link className="primary-button" to="/">
            Back Home
          </Link>
          <a className="secondary-button" href="/#projects">
            View Projects
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default NotFoundPage;
