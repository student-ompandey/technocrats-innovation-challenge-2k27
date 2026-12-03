import { BackgroundSystem, CustomCursor, ScrollProgress } from '../ui';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

/**
 * Layout
 * Root application shell unifying the atmospheric background system,
 * top scroll progress hairline, custom desktop cursor, floating navbar, and footer.
 */
export function Layout({ children }) {
  return (
    <div className="relative min-h-screen bg-bg text-ink">
      <BackgroundSystem />
      <ScrollProgress />
      <CustomCursor />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
