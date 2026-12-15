import { useCallback, useEffect, useState } from 'react';
import { PageRoute, ServiceSlug } from './data/p5Data';
import { ALL_SERVICES, getServiceBySlug } from './data/services';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FreeTrialModal, TrialGoal } from './components/FreeTrialModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { TeamPage } from './pages/TeamPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

const SESSION_DISMISS_KEY = 'p5_trial_modal_dismissed';

const STATIC_ROUTES: PageRoute[] = ['/', '/about', '/services', '/team', '/gallery', '/contact'];
const SERVICE_SLUGS: ServiceSlug[] = ALL_SERVICES.map((s) => s.slug);

function getPageTitle(path: PageRoute): string {
  if (path === '/') return 'P5 Fitness | Strength, Conditioning, Cardio, Yoga & Nutrition';
  if (path === '/about') return 'About Us | P5 Fitness — Brand Mission, Standards & Zones';
  if (path === '/services') return 'Fitness Services | P5 Fitness — 11 Specialized Programs';
  if (path === '/team') return 'Meet the Coaches | P5 Fitness Coaching Roster';
  if (path === '/gallery') return 'Gallery | Inside P5 Fitness Training Floors';
  if (path === '/contact') return 'Contact Us | P5 Fitness — Our Three Branches';

  const slug = path.replace('/services/', '');
  const svc = getServiceBySlug(slug);
  if (svc) {
    return `${svc.title} | P5 Fitness`;
  }
  return 'P5 Fitness | Strength, Conditioning, Cardio & Yoga';
}

function normalizePath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (STATIC_ROUTES.includes(clean as PageRoute)) {
    return clean as PageRoute;
  }
  if (clean.startsWith('/services/')) {
    const slug = clean.replace('/services/', '') as ServiceSlug;
    if (SERVICE_SLUGS.includes(slug)) {
      return `/services/${slug}`;
    }
    return '/services';
  }
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<PageRoute>(() =>
    normalizePath(window.location.pathname)
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [modalGoal, setModalGoal] = useState<TrialGoal>('Strength');
  const [trainerContext, setTrainerContext] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.title = getPageTitle(currentPath);
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Global 20-second "Book Free Trial" pop-up trigger across all pages
  useEffect(() => {
    let alreadyDismissed = false;
    try {
      alreadyDismissed = sessionStorage.getItem(SESSION_DISMISS_KEY) === 'true';
    } catch {
      alreadyDismissed = false;
    }
    if (alreadyDismissed) return;

    const timer = window.setTimeout(() => {
      try {
        if (sessionStorage.getItem(SESSION_DISMISS_KEY) === 'true') return;
      } catch {
        // ignore storage restrictions
      }
      setTrainerContext(undefined);
      setModalGoal('Strength');
      setModalOpen(true);
    }, 20000);

    return () => window.clearTimeout(timer);
  }, [currentPath]);

  const navigate = useCallback(
    (path: PageRoute) => {
      if (path !== currentPath) {
        window.history.pushState({}, '', path);
        setCurrentPath(path);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPath]
  );

  const openTrialModal = useCallback((goal: TrialGoal = 'Strength', context?: string) => {
    setModalGoal(goal);
    setTrainerContext(context);
    setModalOpen(true);
  }, []);

  const markSessionDismissed = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_DISMISS_KEY, 'true');
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    markSessionDismissed();
    setModalOpen(false);
  }, [markSessionDismissed]);

  const activeService = currentPath.startsWith('/services/')
    ? getServiceBySlug(currentPath.replace('/services/', ''))
    : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0D] text-white">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenTrialModal={() => openTrialModal('Strength')}
      />

      <main className="flex-1">
        {currentPath === '/' && (
          <HomePage onOpenTrialModal={openTrialModal} onNavigate={navigate} />
        )}
        {currentPath === '/about' && (
          <AboutPage onOpenTrialModal={openTrialModal} onNavigate={navigate} />
        )}
        {currentPath === '/services' && (
          <ServicesPage onNavigate={navigate} onOpenTrialModal={openTrialModal} />
        )}
        {activeService && (
          <ServiceDetailPage
            service={activeService}
            onNavigate={navigate}
            onOpenTrialModal={openTrialModal}
          />
        )}
        {currentPath === '/team' && <TeamPage onOpenTrialModal={openTrialModal} />}
        {currentPath === '/gallery' && <GalleryPage onOpenTrialModal={openTrialModal} />}
        {currentPath === '/contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} onOpenTrialModal={() => openTrialModal('Strength')} />

      <FreeTrialModal
        isOpen={modalOpen}
        initialGoal={modalGoal}
        trainerContext={trainerContext}
        onClose={handleCloseModal}
        onSubmitted={markSessionDismissed}
      />
    </div>
  );
}
