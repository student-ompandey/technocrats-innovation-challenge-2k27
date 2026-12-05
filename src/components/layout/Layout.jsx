import { SectionIndicator } from '../ui';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

/**
 * Layout
 * Clean warm ivory editorial application shell with sticky top navbar,
 * native browser cursor, quiet desktop section rail, and compact footer.
 */
export function Layout({
  children,
  currentPage = 'home',
  onNavigateHomeSection,
  onNavigateHome,
}) {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <Navbar
        currentPage={currentPage}
        onNavigateHomeSection={onNavigateHomeSection}
        onNavigateHome={onNavigateHome}
      />
      <SectionIndicator
        currentPage={currentPage}
        onSelectSection={onNavigateHomeSection}
      />
      <main className="flex-1">{children}</main>
      <Footer onNavigateHomeSection={onNavigateHomeSection} />
    </div>
  );
}
