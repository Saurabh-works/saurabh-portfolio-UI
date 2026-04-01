import { techTicker } from '../../data/siteContent';

function TechTicker() {
  const items = [...techTicker, ...techTicker];

  return (
    <div className="tech-ticker">
      <div className="tech-ticker-track">
        {items.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}

export default TechTicker;
