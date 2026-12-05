import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Layout } from './components/layout';
import { Hero, JourneySection } from './components/sections';

const loadExperience = () =>
  import('./components/sections/ExperienceSection').then((m) => ({
    default: m.ExperienceSection,
  }));
const loadStats = () =>
  import('./components/sections/StatsSection').then((m) => ({
    default: m.StatsSection,
  }));
const loadGallerySection = () =>
  import('./components/sections/GallerySection').then((m) => ({
    default: m.GallerySection,
  }));
const loadGalleryPage = () =>
  import('./components/sections/GalleryPage').then((m) => ({
    default: m.GalleryPage,
  }));
const loadSponsors = () =>
  import('./components/sections/SponsorsSection').then((m) => ({
    default: m.SponsorsSection,
  }));
const loadTestimonials = () =>
  import('./components/sections/TestimonialsSection').then((m) => ({
    default: m.TestimonialsSection,
  }));
const loadTimeline = () =>
  import('./components/sections/TimelineSection').then((m) => ({
    default: m.TimelineSection,
  }));
const loadFinalCta = () =>
  import('./components/sections/FinalCtaSection').then((m) => ({
    default: m.FinalCtaSection,
  }));

const ExperienceSection = lazy(loadExperience);
const StatsSection = lazy(loadStats);
const GallerySection = lazy(loadGallerySection);
const GalleryPage = lazy(loadGalleryPage);
const SponsorsSection = lazy(loadSponsors);
const TestimonialsSection = lazy(loadTestimonials);
const TimelineSection = lazy(loadTimeline);
const FinalCtaSection = lazy(loadFinalCta);

const EASE_OUT = [0.22, 1, 0.36, 1];

function isGalleryRoute() {
  if (typeof window === 'undefined') return false;
  return (
    window.location.hash === '#/gallery' ||
    window.location.pathname === '/gallery'
  );
}

function SectionFallback({ id, minHeightClass = 'min-h-[360px]' }) {
  return <div id={id} aria-hidden="true" className={minHeightClass} />;
}

/**
 * Root Application
 * Warm editorial Technocrats Innovation Challenge 2K26 -> 2K27 experience
 * with smooth route transitions between Homepage and Dedicated Full Gallery (#/gallery).
 */
function App() {
  const shouldReduceMotion = useReducedMotion();
  const [page, setPage] = useState(() => (isGalleryRoute() ? 'gallery' : 'home'));

  useEffect(() => {
    const syncRoute = () => {
      setPage(isGalleryRoute() ? 'gallery' : 'home');
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  useEffect(() => {
    const warmChunks = () => {
      loadExperience();
      loadStats();
      loadGallerySection();
      loadSponsors();
      loadTestimonials();
      loadTimeline();
      loadFinalCta();
      loadGalleryPage();
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(warmChunks, { timeout: 600 });
      return () => window.cancelIdleCallback(id);
    }

    const timer = setTimeout(warmChunks, 200);
    return () => clearTimeout(timer);
  }, []);

  const openGalleryPage = useCallback(() => {
    window.location.hash = '#/gallery';
    setPage('gallery');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateHome = useCallback(() => {
    if (window.location.hash) {
      window.history.pushState(null, '', `${window.location.pathname}${window.location.search}`);
    }
    setPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateHomeSection = useCallback((sectionId) => {
    const scrollToTarget = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (isGalleryRoute()) {
      window.history.pushState(null, '', `${window.location.pathname}${window.location.search}#${sectionId}`);
      setPage('home');
      setTimeout(scrollToTarget, 120);
    } else {
      window.history.replaceState(null, '', `#${sectionId}`);
      scrollToTarget();
    }
  }, []);

  return (
    <Layout
      currentPage={page}
      onNavigateHome={navigateHome}
      onNavigateHomeSection={navigateHomeSection}
    >
      <AnimatePresence mode="wait">
        {page === 'gallery' ? (
          <motion.div
            key="page-gallery"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={
              shouldReduceMotion ? { duration: 0 } : { duration: 0.26, ease: EASE_OUT }
            }
          >
            <Suspense fallback={<SectionFallback minHeightClass="min-h-[80vh]" />}>
              <GalleryPage onBackHome={navigateHome} />
            </Suspense>
          </motion.div>
        ) : (
          <motion.div
            key="page-home"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={
              shouldReduceMotion ? { duration: 0 } : { duration: 0.22, ease: EASE_OUT }
            }
          >
            <Hero onOpenGallery={openGalleryPage} />
            <JourneySection />
            <Suspense fallback={<SectionFallback id="experience" minHeightClass="min-h-[520px]" />}>
              <ExperienceSection />
            </Suspense>
            <Suspense fallback={<SectionFallback id="stats" minHeightClass="min-h-[480px]" />}>
              <StatsSection />
            </Suspense>
            <Suspense fallback={<SectionFallback id="gallery" minHeightClass="min-h-[760px]" />}>
              <GallerySection onOpenGallery={openGalleryPage} />
            </Suspense>
            <Suspense fallback={<SectionFallback id="sponsors" minHeightClass="min-h-[540px]" />}>
              <SponsorsSection />
            </Suspense>
            <Suspense fallback={<SectionFallback id="testimonials" minHeightClass="min-h-[420px]" />}>
              <TestimonialsSection />
            </Suspense>
            <Suspense fallback={<SectionFallback id="timeline" minHeightClass="min-h-[460px]" />}>
              <TimelineSection />
            </Suspense>
            <Suspense fallback={<SectionFallback id="next-edition" minHeightClass="min-h-[360px]" />}>
              <FinalCtaSection />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}

export default App;
