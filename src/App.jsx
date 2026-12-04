import { lazy, Suspense, useEffect } from 'react';
import { Layout } from './components/layout';
import { Hero, PastHackathonIntro } from './components/sections';
import { WebsitePreloader } from './components/ui';

const loadExperience = () =>
  import('./components/sections/ExperienceSection').then((m) => ({
    default: m.ExperienceSection,
  }));
const loadStats = () =>
  import('./components/sections/StatsSection').then((m) => ({
    default: m.StatsSection,
  }));
const loadWinners = () =>
  import('./components/sections/WinnersSection').then((m) => ({
    default: m.WinnersSection,
  }));
const loadGallery = () =>
  import('./components/sections/GallerySection').then((m) => ({
    default: m.GallerySection,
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
const WinnersSection = lazy(loadWinners);
const GallerySection = lazy(loadGallery);
const SponsorsSection = lazy(loadSponsors);
const TestimonialsSection = lazy(loadTestimonials);
const TimelineSection = lazy(loadTimeline);
const FinalCtaSection = lazy(loadFinalCta);

function SectionPlaceholder({ id, minHeightClass = 'min-h-[420px]' }) {
  return (
    <div
      id={id}
      aria-hidden="true"
      className={`border-t border-border bg-bg ${minHeightClass}`}
    />
  );
}

/**
 * Root Application
 * Continuous digital archive storytelling experience for Technocrats Innovation Challenge 2K26 -> 2K27.
 * Hero and Journey load eagerly; downstream sections split into lazy chunks and warm during browser idle.
 */
function App() {
  useEffect(() => {
    const warmChunks = () => {
      loadExperience();
      loadStats();
      loadWinners();
      loadGallery();
      loadSponsors();
      loadTestimonials();
      loadTimeline();
      loadFinalCta();
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(warmChunks, { timeout: 250 });
      return () => window.cancelIdleCallback(id);
    }

    const timer = setTimeout(warmChunks, 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <WebsitePreloader />
      <Layout>
      <Hero />
      <PastHackathonIntro />
      <Suspense fallback={<SectionPlaceholder id="experience" minHeightClass="min-h-[640px]" />}>
        <ExperienceSection />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder minHeightClass="min-h-[640px]" />}>
        <StatsSection />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="winners" minHeightClass="min-h-[900px]" />}>
        <WinnersSection />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="gallery" minHeightClass="min-h-[1200px]" />}>
        <GallerySection />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="sponsors" minHeightClass="min-h-[720px]" />}>
        <SponsorsSection />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="testimonials" minHeightClass="min-h-[480px]" />}>
        <TestimonialsSection />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder minHeightClass="min-h-[540px]" />}>
        <TimelineSection />
      </Suspense>
      <Suspense fallback={<SectionPlaceholder id="next-edition" minHeightClass="min-h-[420px]" />}>
        <FinalCtaSection />
      </Suspense>
      </Layout>
    </>
  );
}

export default App;
