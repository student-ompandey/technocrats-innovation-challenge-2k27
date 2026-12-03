import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * MagneticButton
 * Premium interactive CTA button with subtle magnetic cursor pull (desktop),
 * animated glowing border sweep, background fill transition, and arrow motion.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  icon: Icon,
  variant = 'cyan',
  size = 'md',
  disabled = false,
  className = '',
  ...props
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || disabled || e.pointerType === 'touch') return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.22);
    y.set(offsetY * 0.22);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-[11px] gap-2',
    md: 'px-6 py-3 text-xs gap-2.5',
    lg: 'px-8 py-4 text-xs gap-3',
  };

  const variantClasses = {
    cyan: [
      'border border-border-cyan bg-cyan/10 text-ink',
      'md:hover:border-cyan md:hover:bg-cyan/20 md:hover:shadow-[0_10px_30px_-8px_rgba(34,211,238,0.34)]',
    ].join(' '),
    accent: [
      'border border-border-accent bg-accent/15 text-ink',
      'md:hover:border-accent md:hover:bg-accent md:hover:text-bg md:hover:shadow-[0_10px_30px_-8px_rgba(255,107,43,0.36)]',
    ].join(' '),
    comingSoon: [
      'border border-border-cyan bg-surface/90 text-ink',
      'md:hover:border-cyan md:hover:bg-cyan/10 md:hover:shadow-[0_10px_32px_-8px_rgba(34,211,238,0.28)]',
    ].join(' '),
    ghost: [
      'border border-border bg-transparent text-ink-muted',
      'md:hover:border-border-strong md:hover:text-ink md:hover:bg-white/[0.04]',
    ].join(' '),
  };

  const sharedClasses = [
    'group relative inline-flex items-center justify-center overflow-hidden rounded-full',
    'font-mono uppercase tracking-[0.16em] transition-[colors,box-shadow,border-color] duration-300 ease-out select-none',
    'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
    sizeClasses[size] || sizeClasses.md,
    variantClasses[variant] || variantClasses.cyan,
    disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inner = (
    <>
      {/* Light sweep sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      <span className="relative z-10">{children}</span>
      {Icon && (
        <Icon className="relative z-10 h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
      )}
    </>
  );

  const Tag = href && !disabled ? motion.a : motion.button;

  return (
    <Tag
      ref={ref}
      href={href && !disabled ? href : undefined}
      onClick={onClick}
      disabled={href ? undefined : disabled}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      whileHover={shouldReduceMotion || disabled ? undefined : { y: -1.5 }}
      whileTap={disabled || shouldReduceMotion ? undefined : { scale: 0.975 }}
      className={sharedClasses}
      {...props}
    >
      {inner}
    </Tag>
  );
}
