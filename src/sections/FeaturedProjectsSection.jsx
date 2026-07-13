import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import SectionTitle from '../components/common/SectionTitle';
import Loader from '../components/common/Loader';
import api from '../utils/api';
import getAssetUrl from '../utils/getAssetUrl';

function FeaturedProjectsSection() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isUserControlled, setIsUserControlled] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await api.get('/projects');
        setProjects(data);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 680) {
        setCardsPerView(1);
        return;
      }

      if (window.innerWidth < 1040) {
        setCardsPerView(2);
        return;
      }

      setCardsPerView(3);
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);

    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  useEffect(() => {
    if (isUserControlled || projects.length <= cardsPerView) {
      return undefined;
    }

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % projects.length);
    }, 2600);

    return () => clearInterval(interval);
  }, [isUserControlled, projects.length, cardsPerView]);

  const visibleProjects = useMemo(() => {
    if (!projects.length) {
      return [];
    }

    return Array.from({ length: Math.min(cardsPerView, projects.length) }, (_, offset) => {
      const projectIndex = (activeIndex + offset) % projects.length;
      return projects[projectIndex];
    });
  }, [activeIndex, cardsPerView, projects]);

  const handlePrevious = () => {
    setIsUserControlled(true);
    setActiveIndex((current) => (current - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setIsUserControlled(true);
    setActiveIndex((current) => (current + 1) % projects.length);
  };

  return (
    <section className="section-block projects-section" id="projects">
      <SectionTitle eyebrow="Projects" title="Selected full-stack work designed to be recruiter-friendly and product-focused." description="Each project balances engineering depth, clean visual presentation, and practical business value." />
      {loading ? (
        <Loader label="Loading featured projects..." />
      ) : (
        <div className="project-carousel">
          <div className="project-carousel-header">
            <div className="carousel-indicator">
              <span>{String(activeIndex + 1).padStart(2, '0')}</span>
              <small>/ {String(projects.length).padStart(2, '0')}</small>
            </div>
            <div className="carousel-controls">
              <button type="button" className="carousel-arrow" onClick={handlePrevious} aria-label="Previous project">
                <FiChevronLeft />
              </button>
              <button type="button" className="carousel-arrow" onClick={handleNext} aria-label="Next project">
                <FiChevronRight />
              </button>
            </div>
          </div> 

          <div className={`project-carousel-viewport cards-${cardsPerView}`}>
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleProjects.map((project, index) => (
                <motion.article
                  className="project-card compact-project-card carousel-card"
                  key={`${project._id}-${activeIndex}-${index}`}
                  initial={{ opacity: 0, x: 40, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -40, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  layout
                >
                  <a className="project-visual small" href={project.liveUrl || project.githubUrl || '#'} target="_blank" rel="noreferrer">
                    <img src={getAssetUrl(project.image)} alt={project.title} />
                  </a>
                  <div className="project-copy">
                    <div className="project-copy-top"><h3>{project.title}</h3><p>{project.shortDescription}</p></div>
                    <div className="project-actions">
                      {project.liveUrl ? <a className="primary-button" href={project.liveUrl} target="_blank" rel="noreferrer">Open Project</a> : null}
                      {project.githubUrl ? <a className="secondary-button" href={project.githubUrl} target="_blank" rel="noreferrer">Source Code</a> : null}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </section>
  );
}

export default FeaturedProjectsSection;
