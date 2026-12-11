import type { Skill } from '../../api/portfolioApi';
import './Marquee.css';

const FALLBACK_ITEMS = [
  'React.js', 'Next.js', 'JavaScript', 'TypeScript',
  'Node.js', 'Flask', 'Python', 'MongoDB', 'Three.js', 'GSAP', 'Figma',
];

export default function Marquee({ skills }: { skills?: Skill[] }) {
  const items = skills && skills.length > 0 ? skills.map((s) => s.name) : FALLBACK_ITEMS;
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

