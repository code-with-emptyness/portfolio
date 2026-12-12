import type { Skill } from '../../api/portfolioApi';
import './Marquee.css';

export default function Marquee({ skills }: { skills?: Skill[] }) {
  const items = (skills ?? []).map((s) => s.name);
  if (items.length === 0) return null;
  const repeat = [...items, ...items];

  return (
    <section className="marquee-section" aria-label="Technologies" aria-hidden="true">
      <div className="marquee-track">
        <div className="marquee-inner">
          {repeat.map((item, i) => (
            <span key={i} className="marquee-item font-mono">
              {item}
              <span className="marquee-dot" aria-hidden="true">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

