import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

const iconMap = {
  LinkedIn: <FiLinkedin />,
  GitHub: <FiGithub />,
  LeetCode: <SiLeetcode />,
  Email: <FiMail />
};

function SocialLinks({ links, compact = false, showLabels = true }) {
  return (
    <div className={`social-links ${compact ? 'compact' : ''}`}>
      {links.map((item) => (
        <a key={item.label} href={item.url} target="_blank" rel="noreferrer" aria-label={item.label}>
          <span>{iconMap[item.label]}</span>
          {!compact && showLabels ? <strong>{item.label}</strong> : null}
        </a>
      ))}
    </div>
  );
}

export default SocialLinks;
