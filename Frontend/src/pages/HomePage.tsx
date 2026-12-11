import { useEffect } from 'react';
import Hero from '../components/home/Hero';
import Marquee from '../components/home/Marquee';
import FeaturedProjects from '../components/home/FeaturedProjects';
import About from '../components/home/About';
import Skills from '../components/home/Skills';
import Services from '../components/home/Services';
import Process from '../components/home/Process';
import ContactCTA from '../components/home/ContactCTA';
import type { PortfolioOverviewData } from '../api/portfolioApi';

export default function HomePage({ overview }: { overview?: PortfolioOverviewData | null }) {
  useEffect(() => {
    if (overview?.profile) {
      document.title = `${overview.profile.name} — ${overview.profile.role} · ${overview.profile.location}`;
    } else {
      document.title = 'GOD GAMER — Full-Stack Developer · Kanpur, India';
    }
  }, [overview?.profile]);

  return (
    <main>
      <Hero profile={overview?.profile} />
      <Marquee skills={overview?.skills} />
      <FeaturedProjects projects={overview?.featuredProjects} />
      <About profile={overview?.profile} />
      <Skills skills={overview?.skills} />
      <Services services={overview?.services} />
      <Process steps={overview?.process} />
      <ContactCTA profile={overview?.profile} />
    </main>
  );
}

