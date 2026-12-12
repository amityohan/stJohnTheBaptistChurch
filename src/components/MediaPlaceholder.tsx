import { Camera, Landmark, User } from 'lucide-react';

interface MediaPlaceholderProps {
  variant?: 'church' | 'portrait' | 'ministry' | 'history';
  label: string;
  sublabel?: string;
  aspectClass?: string;
  className?: string;
}

export function MediaPlaceholder({
  variant = 'ministry',
  label,
  sublabel = 'Official photograph forthcoming',
  aspectClass = 'aspect-[4/3]',
  className = '',
}: MediaPlaceholderProps) {
  const Icon =
    variant === 'portrait' ? User : variant === 'church' || variant === 'history' ? Landmark : Camera;

  return (
    <div
      role="img"
      aria-label={`${label} — ${sublabel}`}
      className={`heritage-surface relative flex flex-col items-center justify-center border border-border px-6 py-8 text-center ${aspectClass} ${className}`}
    >
      {/* Subtle architectural corner rules */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-gold/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-gold/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-gold/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r border-b border-gold/60"
      />

      <div className="mb-3 flex h-12 w-12 items-center justify-center border border-gold/40 bg-ivory text-gold-dark">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="font-serif text-lg font-medium text-burgundy">{label}</p>
      <p className="mt-1 text-xs tracking-wide text-muted uppercase">{sublabel}</p>
    </div>
  );
}
