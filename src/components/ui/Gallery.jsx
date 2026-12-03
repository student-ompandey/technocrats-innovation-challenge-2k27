import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ParallaxImage } from './ParallaxImage';

/**
 * Gallery
 * Editorial asymmetric photography showcase with horizontal scroll offset,
 * large/small/wide/portrait framing, and staggered scroll reveals.
 */
export function Gallery({ frames = [] }) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [largeTop, smallDetail, wideFrame, portraitFrame, largeBottom] = frames;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const driftLeft = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const driftRight = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <div ref={ref} className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-7">
      {/* Row 1: Large featured + small offset detail */}
      {largeTop && (
        <motion.div
          style={shouldReduceMotion ? undefined : { x: driftLeft }}
          className="md:col-span-8 will-change-transform"
        >
          <ParallaxImage
            src={largeTop.src}
            code={largeTop.code}
            caption={largeTop.caption}
            aspectClass="aspect-[16/10]"
            parallaxStrength={22}
          />
        </motion.div>
      )}

      {smallDetail && (
        <motion.div
          style={shouldReduceMotion ? undefined : { x: driftRight }}
          className="md:col-span-4 md:pt-10 will-change-transform"
        >
          <ParallaxImage
            src={smallDetail.src}
            code={smallDetail.code}
            caption={smallDetail.caption}
            aspectClass="aspect-square"
            parallaxStrength={28}
          />
        </motion.div>
      )}

      {/* Row 2: Wide frame */}
      {wideFrame && (
        <div className="md:col-span-10 md:col-start-2">
          <ParallaxImage
            src={wideFrame.src}
            code={wideFrame.code}
            caption={wideFrame.caption}
            aspectClass="aspect-[21/9]"
            parallaxStrength={18}
          />
        </div>
      )}

      {/* Row 3: Portrait + Large Anchor */}
      {portraitFrame && (
        <motion.div
          style={shouldReduceMotion ? undefined : { x: driftLeft }}
          className="md:col-span-5 will-change-transform"
        >
          <ParallaxImage
            src={portraitFrame.src}
            code={portraitFrame.code}
            caption={portraitFrame.caption}
            aspectClass="aspect-[4/5]"
            parallaxStrength={26}
          />
        </motion.div>
      )}

      {largeBottom && (
        <motion.div
          style={shouldReduceMotion ? undefined : { x: driftRight }}
          className="md:col-span-7 md:pt-8 will-change-transform"
        >
          <ParallaxImage
            src={largeBottom.src}
            code={largeBottom.code}
            caption={largeBottom.caption}
            aspectClass="aspect-[16/11]"
            parallaxStrength={20}
          />
        </motion.div>
      )}
    </div>
  );
}
