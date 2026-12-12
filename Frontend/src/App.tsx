import { useState, useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollProgress from './components/animations/ScrollProgress';
import IntroLoader from './components/animations/IntroLoader';
import { fetchPortfolioOverview, type PortfolioOverviewData } from './api/portfolioApi';

// Pages
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  const [introFinished, setIntroFinished] = useState(false);
  const [routeTransitioning, setRouteTransitioning] = useState(false);
  const [overview, setOverview] = useState<PortfolioOverviewData | null>(null);
  const location = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    fetchPortfolioOverview()
      .then((res) => setOverview(res))
      .catch(() => {});
  }, []);

  // Scroll to top & trigger smooth transition on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setRouteTransitioning(true);
  }, [location.pathname]);

  const profile = overview?.profile ?? null;
  const loaderSubtitle = profile
    ? [profile.role, profile.location].filter(Boolean).join(' · ')
    : '';

  return (
    <div className="portfolio-app">
      {/* Intro cinematic loader on initial entrance */}
      {!introFinished && (
        <IntroLoader
          monogram={profile?.name_monogram || ''}
          subtitle={loaderSubtitle}
          onComplete={() => setIntroFinished(true)}
        />
      )}

      {/* Smooth transition flash on route switches */}
      {introFinished && routeTransitioning && (
        <IntroLoader
          key={location.pathname}
          quick
          monogram={profile?.name_monogram || ''}
          subtitle={loaderSubtitle}
          onComplete={() => setRouteTransitioning(false)}
        />
      )}

      {/* Top reading/scroll progress line */}
      <ScrollProgress />

      {/* Persistent cinematic navigation */}
      <Navbar profile={profile} />

      {/* Main page viewports */}
      <Routes>
        <Route path="/" element={<HomePage overview={overview} />} />
        <Route path="/projects" element={<ProjectsPage profile={profile} />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage profile={profile} />} />
        <Route
          path="/contact"
          element={
            <ContactPage
              profile={profile}
              projectTypes={overview?.contactProjectTypes}
            />
          }
        />
        <Route path="*" element={<NotFoundPage profile={profile} />} />
      </Routes>

      {/* Universal footer */}
      <Footer profile={profile} />
    </div>
  );
}
