import { motion } from 'framer-motion';

/**
 * Button
 * Clean architectural button with subtle light sweep and glow transitions.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  icon: Icon,
  iconPosition = 'right',
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  const isComingSoon = variant === 'comingSoon';
  const isDisabled = disabled || isComingSoon;

  const sizeClasses = {
    sm: 'px-3.5 py-2 text-[11px] gap-2',
    md: 'px-5 py-2.5 text-xs gap-2.5',
    lg: 'px-7 py-3.5 text-xs gap-3',
  };

  const variantClasses = {
    primary: [
      'bg-cyan/15 text-ink border border-border-cyan font-medium',
      'hover:bg-cyan/25 hover:border-cyan hover:shadow-[0_0_24px_rgba(34,211,238,0.22)]',
    ].join(' '),
    secondary: [
      'bg-surface/90 text-ink border border-border-strong backdrop-blur-sm',
      'hover:border-violet hover:text-violet-bright hover:bg-surface-elevated',
    ].join(' '),
    ghost: [
      'bg-transparent text-ink-muted border border-transparent',
      'hover:text-ink hover:border-border',
    ].join(' '),
    comingSoon: [
      'bg-surface/90 text-ink-muted border border-border-accent cursor-not-allowed',
    ].join(' '),
  };

  const baseClasses = [
    'group relative inline-flex items-center justify-center overflow-hidden rounded-full',
    'font-mono uppercase tracking-[0.16em] transition-all duration-300 ease-out select-none',
    'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
    sizeClasses[size] || sizeClasses.md,
    variantClasses[variant] || variantClasses.primary,
    isDisabled && !isComingSoon ? 'opacity-50 pointer-events-none' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {!isDisabled && variant !== 'ghost' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
      )}
      {isComingSoon && (
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
      )}
      {Icon && iconPosition === 'left' && (
        <Icon className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" />
      )}
      <span className="relative z-10">{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (href && !isDisabled) {
    return (
      <motion.a href={href} whileTap={{ scale: 0.985 }} className={baseClasses} {...props}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      aria-disabled={isDisabled || undefined}
      whileTap={!isDisabled ? { scale: 0.985 } : undefined}
      className={baseClasses}
      {...props}
    >
      {content}
    </motion.button>
  );
}
