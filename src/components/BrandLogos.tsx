import type { BrandId } from '../lib/storeLogic';

export function SoleXLogo({
  variant = 'light',
  className = '',
}: {
  variant?: 'light' | 'dark';
  className?: string;
}) {
  const baseText = variant === 'dark' ? 'text-ink-inverse' : 'text-ink';
  return (
    <span
      className={`font-display inline-flex items-baseline font-extrabold tracking-[var(--tracking-display)] leading-none select-none ${baseText} ${className}`}
    >
      <span>SOLE</span>
      <span className="text-accent">X</span>
    </span>
  );
}

export function BrandMark({
  brand,
  className = 'h-7 w-auto',
}: {
  brand: BrandId;
  className?: string;
}) {
  switch (brand) {
    case 'nike':
      return (
        <svg
          viewBox="0 0 110 42"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <text
            x="24"
            y="18"
            fontFamily="Outfit, sans-serif"
            fontWeight="800"
            fontStyle="italic"
            fontSize="16"
            letterSpacing="0.02em"
          >
            NIKE
          </text>
          <path d="M18 29.5c-4.4 1.5-8.1 1.4-9.8-.6-1.5-1.8-.8-5.3 2.3-9.3-1.4 2.8-1.4 5.2.3 6.2 1.8 1.1 5.1.8 9.9-.6L93 8.8 29.2 31.8c-3.9 1.4-7.6 2-11.2 1.6v-3.9z" />
        </svg>
      );
    case 'adidas':
      return (
        <svg
          viewBox="0 0 96 44"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <g transform="translate(26, 2)">
            <polygon points="8,24 14,24 10,16 4,19" />
            <polygon points="18,24 24,24 16,10 10,13" />
            <polygon points="28,24 34,24 22,3 16,6" />
          </g>
          <text
            x="48"
            y="38"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="14.5"
            letterSpacing="-0.02em"
          >
            adidas
          </text>
        </svg>
      );
    case 'puma':
      return (
        <svg
          viewBox="0 0 108 42"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <text
            x="8"
            y="31"
            fontFamily="Outfit, sans-serif"
            fontWeight="800"
            fontSize="19"
            letterSpacing="0.02em"
          >
            PUMA
          </text>
          <path d="M72 18c4-5 10-8 16-8 2.5 0 4.5.8 5.2 2.1-2.2-.3-4.2.5-5.6 2.1 2.2.3 3.7 1.3 4.3 2.9-2.8-1.2-5.4-1.2-7.8 0-3.2 1.6-6.2 4.3-8.6 7.4-.9-2.3-2.1-4.1-3.5-5.1z" />
        </svg>
      );
    case 'new-balance':
      return (
        <svg
          viewBox="0 0 112 44"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <g transform="translate(29, 3)">
            <rect x="0" y="5" width="11" height="2.2" />
            <rect x="2" y="9.5" width="10" height="2.2" />
            <rect x="0" y="14" width="11" height="2.2" />
            <text
              x="12"
              y="18"
              fontFamily="Outfit, sans-serif"
              fontWeight="800"
              fontStyle="italic"
              fontSize="21"
              letterSpacing="-0.06em"
            >
              NB
            </text>
          </g>
          <text
            x="56"
            y="36"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="600"
            fontSize="10.5"
            letterSpacing="0.02em"
          >
            new balance
          </text>
        </svg>
      );
    case 'converse':
      return (
        <svg
          viewBox="0 0 108 44"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <polygon points="44,5 46.8,11.2 53.5,11.7 48.4,16.1 49.9,22.6 44,19.1 38.1,22.6 39.6,16.1 34.5,11.7 41.2,11.2" />
          <polygon points="56,6 64,14 56,22 51.5,22 59.5,14 51.5,6" />
          <text
            x="54"
            y="36"
            textAnchor="middle"
            fontFamily="Outfit, sans-serif"
            fontWeight="700"
            fontSize="11"
            letterSpacing="0.14em"
          >
            CONVERSE
          </text>
        </svg>
      );
    case 'vans':
      return (
        <svg
          viewBox="0 0 112 44"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M22 7h68v2.6H34.5l-4.2 15.8h-4.6L30.8 9.6H22V7z" />
          <text
            x="59"
            y="24"
            textAnchor="middle"
            fontFamily="Outfit, sans-serif"
            fontWeight="800"
            fontSize="19"
            letterSpacing="0.04em"
          >
            VANS
          </text>
          <text
            x="56"
            y="36"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="7.5"
            letterSpacing="0.08em"
          >
            "OFF THE WALL"
          </text>
        </svg>
      );
  }
}
