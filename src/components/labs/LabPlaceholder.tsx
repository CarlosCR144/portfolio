import type { LabPlaceholderCopy } from '@/data/types';

export interface LabPlaceholderProps extends LabPlaceholderCopy {
  readonly code: string;
}

export default function LabPlaceholder({
  code,
  statusLabel,
  title,
  message,
}: LabPlaceholderProps) {
  return (
    <section
      className="rounded-md border border-border-subtle bg-elevated p-6"
      aria-label={title}
    >
      <div className="flex items-center gap-3 text-accent-ink">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0 stroke-accent"
        >
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(-24 12 12)" />
          <circle cx="12" cy="12" r="1.5" />
        </svg>
        <span className="font-mono text-xs uppercase tracking-wider">
          {code} · {statusLabel}
        </span>
      </div>
      <h2 className="mt-3 font-display text-2xl text-ink">{title}</h2>
      <p className="mt-2 max-w-prose text-sm text-muted">{message}</p>
    </section>
  );
}
