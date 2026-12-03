import { Layout } from './components/layout';
import {
  ExperienceSection,
  FinalCtaSection,
  GallerySection,
  Hero,
  PastHackathonIntro,
  SponsorsSection,
  StatsSection,
  TestimonialsSection,
  TimelineSection,
  WinnersSection,
} from './components/sections';

/**
 * Root Application
 * Continuous digital archive storytelling experience for Technocrats Innovation Challenge 2K26 -> 2K27.
 */
function App() {
  return (
    <Layout>
      <Hero />
      <PastHackathonIntro />
      <ExperienceSection />
      <StatsSection />
      <WinnersSection />
      <GallerySection />
      <SponsorsSection />
      <TestimonialsSection />
      <TimelineSection />
      <FinalCtaSection />
    </Layout>
  );
}

export default App;
