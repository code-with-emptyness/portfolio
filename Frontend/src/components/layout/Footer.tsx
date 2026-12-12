import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import type { SiteProfileData } from '../../api/portfolioApi';
import './Footer.css';

export default function Footer({ profile }: { profile?: SiteProfileData | null }) {
  const year = new Date().getFullYear();
  const monogram = profile?.name_monogram || '';
  const name = profile?.name || '';
  const shortTagline = profile?.short_tagline || '';
  const location = profile?.location || '';
  const email = profile?.dev_email || '';
  const github = profile?.dev_github_link || '';
  const linkedin = profile?.dev_linkedin_link || '';

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span>{monogram}</span>{monogram && <span className="footer__slash">/</span>}
            </Link>
            <p className="footer__tagline font-mono">{shortTagline}</p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <Link to="/" className="footer__link">Home</Link>
            <Link to="/projects" className="footer__link">Projects</Link>
            <Link to="/contact" className="footer__link">Contact</Link>
          </nav>

          <div className="footer__socials">
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="GitHub">
                <GithubIcon size={18} />
              </a>
            )}
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="LinkedIn">
                <LinkedinIcon size={18} />
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className="footer__social footer__social--email" aria-label="Email">
                <ArrowUpRight size={18} />
                <span>Email</span>
              </a>
            )}
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy font-mono">
            © {year} {name} — All rights reserved.
          </p>
          <p className="footer__location font-mono">
            {location}
          </p>
        </div>
      </div>
    </footer>
  );
}

