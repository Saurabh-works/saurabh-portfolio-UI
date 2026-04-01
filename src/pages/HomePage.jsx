import { motion } from 'framer-motion';
import { pageTransition } from '../utils/motion';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import SkillsSection from '../sections/SkillsSection';
import ExperienceSection from '../sections/ExperienceSection';
import FeaturedProjectsSection from '../sections/FeaturedProjectsSection';
import EducationSection from '../sections/EducationSection';
import AchievementsSection from '../sections/AchievementsSection';
import ContactSection from '../sections/ContactSection';

function HomePage() {
  return (
    <motion.div className="page-shell" {...pageTransition}>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <FeaturedProjectsSection />
      <EducationSection />
      <AchievementsSection />
      <ContactSection />
    </motion.div>
  );
}

export default HomePage;
