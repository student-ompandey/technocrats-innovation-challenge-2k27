import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Expand } from 'lucide-react';
import { GALLERY_ARCHIVE } from '../../data/galleryData';
import { LightboxModal, RevealSection, SectionHeading } from '../ui';

const EASE_OUT = [0.22, 1, 0.36, 1];

function DesktopPhotoParallax({ targetRef, range = 12, children }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);
  return (
    <motion.div style={{ y }} className="h-[110%] w-full -mt-[5%] will-change-transform">
      {children}
    </motion.div>
  );
}

function FeaturedPhotoCard({
  item,
  idx,
  isDesktop,
  shouldReduceMotion,
  onSelect,
}) {
  const cardRef = useRef(null);
  const useParallax = isDesktop && !shouldReduceMotion && (idx === 0 || idx === 5);
  const parallaxRange = idx === 0 ? 14 : 10;

  const imgEl = (
    <img
      src={item.highSrc}
      srcSet={`${item.thumbSrc} ${item.thumbWidth}w, ${item.highSrc} ${item.width}w, ${item.originalSrc} ${item.origWidth}w`}
      sizes="(min-width: 1024px) 1100px, 95vw"
      alt={item.alt}
      width={item.origWidth}
      height={item.origHeight}
      loading="lazy"
      decoding="async"
      className={[
        'h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]',
        item.objectPosition,
      ].join(' ')}
    />
  );

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(idx)}
      aria-label={`Open full view: ${item.alt}`}
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 18, clipPath: 'inset(5% 0% 5% 0%)' }
      }
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 'some' }}
      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.56, delay: idx * 0.06, ease: EASE_OUT }
      }
      className={[
        'group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface text-left transition-shadow duration-200 hover:border-border-strong hover:shadow-[0_16px_38px_-18px_rgba(18,19,22,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40',
        item.homeSpan === 'lg:col-span-12' ? 'sm:col-span-2 lg:col-span-12' : item.homeSpan,
      ].join(' ')}
    >
      <div
        className={[
          'relative w-full flex-1 overflow-hidden bg-surface-soft',
          item.aspectClass || 'aspect-[16/10]',
        ].join(' ')}
      >
        {useParallax ? (
          <DesktopPhotoParallax targetRef={cardRef} range={parallaxRange}>
            {imgEl}
          </DesktopPhotoParallax>
        ) : (
          imgEl
        )}

        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-ink/80 text-white opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:scale-105"
        >
          <Expand className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border bg-surface px-4 py-3 text-xs text-ink-muted">
        <span className="truncate font-medium text-ink">{item.categoryLabel}</span>
        <span className="shrink-0 text-ink-subtle">Photo {item.index}</span>
      </div>
    </motion.button>
  );
}

/**
 * GallerySection
 * Homepage asymmetric editorial photography showcase displaying 6 curated
 * TIC 2K26 photographs with subtle desktop scroll parallax, curtain reveals,
 * smooth hover zoom, direct lightbox preview, and "Explore Full Gallery" route CTA.
 */
export function GallerySection({ onOpenGallery }) {
  const shouldReduceMotion = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const featuredItems = GALLERY_ARCHIVE.items.filter((item) => item.featuredOnHome);

  return (
    <RevealSection id="gallery" className="border-t border-border py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={GALLERY_ARCHIVE.eyebrow}
          title={GALLERY_ARCHIVE.heading}
          subtitle={GALLERY_ARCHIVE.subtitle}
          action={
            <motion.a
              href="#/gallery"
              onClick={(e) => {
                if (onOpenGallery) {
                  e.preventDefault();
                  onOpenGallery();
                }
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent"
            >
              <span>Explore Full Gallery</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
          }
        />

        {/* Asymmetric Editorial Photo Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {featuredItems.map((item, idx) => (
            <FeaturedPhotoCard
              key={item.id}
              item={item}
              idx={idx}
              isDesktop={isDesktop}
              shouldReduceMotion={shouldReduceMotion}
              onSelect={setLightboxIndex}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:justify-start">
          <motion.a
            href="#/gallery"
            onClick={(e) => {
              if (onOpenGallery) {
                e.preventDefault();
                onOpenGallery();
              }
            }}
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink/35 hover:bg-surface-soft"
          >
            <span>Explore Full Gallery ({GALLERY_ARCHIVE.items.length} Photos)</span>
            <ArrowUpRight
              className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </motion.a>
        </div>
      </div>

      <LightboxModal
        items={featuredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </RevealSection>
  );
}
