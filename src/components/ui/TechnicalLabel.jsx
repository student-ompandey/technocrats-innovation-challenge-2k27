/**
 * TechnicalLabel
 * Monospace system tag for archive indicators and metadata.
 */
export function TechnicalLabel({
  children,
  code,
  variant = 'default',
  active = false,
  className = '',
}) {
  const variantClasses = {
    default: 'text-ink-muted border-border bg-transparent',
    cyan: 'text-cyan border-border-cyan bg-cyan-dim',
    accent: 'text-accent border-border-accent bg-accent-dim',
    bordered: 'text-ink border-border-strong bg-surface/80',
  };

  return (
    <span
      className={[
        'inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] leading-none',
        variant !== 'default' ? 'rounded-full border px-3 py-1.5' : 'py-0.5',
        variantClasses[variant] || variantClasses.default,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {active && (
        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan" />
        </span>
      )}
      {code && <span className="text-cyan font-medium">[{code}]</span>}
      <span>{children}</span>
    </span>
  );
}
