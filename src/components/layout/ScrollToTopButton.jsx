import { useEffect, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import useScrollProgress from '../../hooks/useScrollProgress';

function ScrollToTopButton() {
  const progress = useScrollProgress();
  const [visible, setVisible] = useState(false);

  useEffect(() => setVisible(progress > 8), [progress]);

  return (
    <button
      type="button"
      className={`scroll-top-button ${visible ? 'visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
    >
      <svg viewBox="0 0 36 36" className="progress-ring">
        <path className="progress-ring-bg" d="M18 2.5a15.5 15.5 0 1 1 0 31a15.5 15.5 0 1 1 0-31" />
        <path
          className="progress-ring-fill"
          d="M18 2.5a15.5 15.5 0 1 1 0 31a15.5 15.5 0 1 1 0-31"
          style={{ strokeDashoffset: 100 - progress }}
        />
      </svg>
      <FiArrowUp />
    </button>
  );
}

export default ScrollToTopButton;
