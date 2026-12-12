import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2 } from 'lucide-react';
import type { SiteProfileData } from '../../api/portfolioApi';
import './About.css';

export default function About({ profile }: { profile?: SiteProfileData | null }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.about-reveal');
    if (!els) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add('about-reveal--visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [profile]);

  const stats = Array.isArray(profile?.about_stats) ? profile.about_stats : [];
  const pills = Array.isArray(profile?.about_pills) ? profile.about_pills : [];

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          {/* Left: Image placeholder */}
          <div className="about-visual about-reveal">
            <div className="about-portrait">
              {profile?.about_image ? (
                <img
                  src={profile.about_image}
                  alt={profile.name || 'Developer portrait'}
                  className="about-portrait__img"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' }}
                />
              ) : (
                <div className="about-portrait__placeholder">
                  <Code2 size={48} color="var(--lime)" />
                  <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.75rem' }}>
                    {profile?.name || ''}
                  </span>
                </div>
              )}
              <div className="about-portrait__border" />
            </div>
            {/* Floating stat cards */}
            {stats[0] && (
              <div className="about-stat about-stat--1">
                <span className="about-stat__num font-heading">{stats[0].value}</span>
                <span className="about-stat__label font-mono">{stats[0].label}</span>
              </div>
            )}
            {stats[1] && (
              <div className="about-stat about-stat--2">
                <span className="about-stat__num font-heading">{stats[1].value}</span>
                <span className="about-stat__label font-mono">{stats[1].label}</span>
              </div>
            )}
          </div>

          {/* Right: Content */}
          <div className="about-content">
            <div className="about-reveal">
              <span className="about-label font-mono">/ ABOUT ME</span>
              <h2 className="about-heading font-heading">
                {profile?.about_title || ''}
              </h2>
            </div>

            {profile?.about_description
              ? profile.about_description
                  .split(/\r?\n\r?\n/)
                  .filter(Boolean)
                  .map((para, idx) => (
                    <p key={idx} className="about-text about-reveal">
                      {para}
                    </p>
                  ))
              : null}

            {profile?.about_quote && (
              <div className="about-philosophy about-reveal">
                <div className="about-philosophy__icon">
                  <Code2 size={20} color="var(--lime)" />
                </div>
                <p className="about-philosophy__text font-mono">
                  "{profile.about_quote}"
                </p>
              </div>
            )}

            {pills.length > 0 && (
              <div className="about-tags about-reveal">
                {pills.map((t) => (
                  <span key={t} className="about-tag font-mono">{t}</span>
                ))}
              </div>
            )}

            <Link to="/contact" className="about-cta about-reveal">
              Let's Work Together
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

