import { useState, useEffect, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { registerLenis, scrollToY, scrollToElement, docTop } from './utils/scroll';
import GlobalDoodleFilter from './components/GlobalDoodleFilter';
import FlyThroughPage from './components/FlyThroughPage';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import FixedBackground from './components/FixedBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import StageMascot from './components/StageMascot';
import OpeningIntro from './components/OpeningIntro';
import FlyingRobot from './components/FlyingRobot';
import BstackHero from './components/bstack/BstackHero';
import AboutSection from './components/AboutSection';
import VerticalsSection from './components/VerticalsSection';
import ProjectsSection from './components/ProjectsSection';
import EventsSection from './components/EventsSection';
import TeamSection from './components/TeamSection';
import FooterSection from './components/FooterSection';

gsap.registerPlugin(ScrollTrigger);

let openingHasPlayed = false;

function HomePage({
  activeSection,
  onNavigate,
}: {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}) {
  const [showOpening] = useState(() => !openingHasPlayed);
  const [introDone, setIntroDone] = useState(openingHasPlayed);

  const handleIntroComplete = useCallback(() => {
    openingHasPlayed = true;
    setIntroDone(true);
  }, []);

  return (
    <main className="relative z-10 w-full overflow-x-clip">
      {showOpening && <OpeningIntro onComplete={handleIntroComplete} />}
      <FlyingRobot launched={introDone} />
      <BstackHero activeSection={activeSection} onNavigate={onNavigate} ready={introDone} />
      <AboutSection />
      <VerticalsSection onNavigate={onNavigate} />
      <EventsSection />
      <FooterSection />
    </main>
  );
}

function ProjectsPage() {
  return (
    <main className="relative z-10 w-full overflow-x-clip">
      <ProjectsSection scrollProgress={0} />
      <FooterSection />
    </main>
  );
}

function CrewPage() {
  return (
    <main className="relative z-10 w-full overflow-x-clip">
      <div className="min-h-screen pt-20">
        <TeamSection />
      </div>
      <FooterSection />
    </main>
  );
}

function SiteApp() {
  const [activeSection, setActiveSection] = useState('home');
  const [pastHero, setPastHero] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.14,
      orientation: 'vertical',
      smoothWheel: true,
      syncTouch: false,
    });
    registerLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (location.pathname === '/projects') {
      setActiveSection('projects');
      setPastHero(true);
      return;
    }
    if (location.pathname === '/team') {
      setActiveSection('team');
      setPastHero(true);
      return;
    }
    setActiveSection('home');

    let rafId = 0;
    let lastPastHero: boolean | null = null;
    let lastSection = 'home';
    const sections = ['home', 'about', 'verticals', 'events'];

    const updateOnFrame = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const heroEl = document.getElementById('home');
      const heroThreshold = heroEl ? Math.max(240, heroEl.offsetHeight - 120) : window.innerHeight * 0.75;
      const isPast = scrollY >= heroThreshold;
      if (isPast !== lastPastHero) {
        lastPastHero = isPast;
        setPastHero(isPast);
      }

      const currentScroll = scrollY + window.innerHeight * 0.35;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = docTop(el);
          if (currentScroll >= top && currentScroll < top + el.offsetHeight) {
            if (id !== lastSection) {
              lastSection = id;
              setActiveSection(id);
            }
            break;
          }
        }
      }
    };

    const handleScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateOnFrame);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateOnFrame();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [location.pathname]);

  const handleNavbarNavigate = (sectionId: string) => {
    if (sectionId === 'projects') {
      navigate('/projects');
      scrollToY(0);
      return;
    }
    if (sectionId === 'team') {
      navigate('/team');
      scrollToY(0);
      return;
    }
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        if (sectionId === 'home') scrollToY(0);
        else {
          const targetId = sectionId === 'join' ? 'contact' : sectionId;
          const el = document.getElementById(targetId);
          if (el) scrollToElement(el);
        }
      }, 80);
      return;
    }
    if (sectionId === 'home') {
      scrollToY(0);
      return;
    }
    const targetId = sectionId === 'join' ? 'contact' : sectionId;
    const el = document.getElementById(targetId);
    if (el) scrollToElement(el);
  };

  return (
    <div className="relative min-h-screen w-full bg-transparent text-[#E6EDF7] font-body selection:bg-[#67E8F9] selection:text-[#0B0A16]">
      <GlobalDoodleFilter />
      <FixedBackground />
      <CustomCursor />
      <StageMascot />
      <div
        className={`transition-opacity duration-300 ${
          pastHero ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <Navbar activeSection={activeSection} onNavigate={handleNavbarNavigate} />
      </div>
      <Routes>
        <Route
          path="/"
          element={<HomePage activeSection={activeSection} onNavigate={handleNavbarNavigate} />}
        />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/team" element={<CrewPage />} />
        <Route
          path="*"
          element={<HomePage activeSection={activeSection} onNavigate={handleNavbarNavigate} />}
        />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/flythrough" element={<FlyThroughPage />} />
      <Route path="*" element={<SiteApp />} />
    </Routes>
  );
}
